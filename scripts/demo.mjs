// Demo: an agent's "Fix NPE in RefundService, added test" PR on a tiny Java service.
// Commit 1 adds a test that passes on main too (Weak). Commit 2 adds a test that really
// catches the bug (Proven). Runs the Receipts CLI (dist/cli.js) on each and prints the receipts.
//
// Usage: npm run build && node scripts/demo.mjs [--gradle | --python] [--out docs]
// Needs: git, and Maven with Java 17+ (or Gradle with --gradle, or pytest with --python).
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const python = process.argv.includes('--python');
const gradle = process.argv.includes('--gradle');
const outIdx = process.argv.indexOf('--out');
const outDir = outIdx > 0 ? resolve(process.argv[outIdx + 1]) : undefined;

const env = { ...process.env, GIT_AUTHOR_NAME: 'Demo Agent', GIT_AUTHOR_EMAIL: 'agent@example.com', GIT_COMMITTER_NAME: 'Demo Agent', GIT_COMMITTER_EMAIL: 'agent@example.com' };
const dir = mkdtempSync(join(tmpdir(), 'receipts-demo-'));
const git = (...a) => execFileSync('git', a, { cwd: dir, env, encoding: 'utf8' }).trim();
const write = (files) => {
  for (const [p, c] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, p)), { recursive: true });
    writeFileSync(join(dir, p), c);
  }
};

const JAVA = {
  base: {
    'pom.xml': `<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.example</groupId>
  <artifactId>refund-service</artifactId>
  <version>1.0.0</version>
  <properties>
    <maven.compiler.release>17</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  </properties>
  <dependencies>
    <dependency>
      <groupId>org.junit.jupiter</groupId>
      <artifactId>junit-jupiter</artifactId>
      <version>5.11.4</version>
      <scope>test</scope>
    </dependency>
  </dependencies>
  <build>
    <plugins>
      <plugin><artifactId>maven-surefire-plugin</artifactId><version>3.5.2</version></plugin>
    </plugins>
  </build>
</project>
`,
    'src/main/java/com/example/refund/Order.java': `package com.example.refund;

public record Order(String id, long paidCents, long feeCents) {}
`,
    'src/main/java/com/example/refund/RefundService.java': `package com.example.refund;

public class RefundService {
    /** Amount to refund: what the customer paid, minus the fee we keep. */
    public long refundCents(Order order) {
        return order.paidCents() - order.feeCents();
    }
}
`,
    'src/test/java/com/example/refund/RefundServiceTest.java': `package com.example.refund;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class RefundServiceTest {
    private final RefundService service = new RefundService();

    @Test
    void refundsPaidAmountMinusFee() {
        assertEquals(9_500, service.refundCents(new Order("A-1", 10_000, 500)));
    }
}
`,
  },
  fix: {
    'src/main/java/com/example/refund/RefundService.java': `package com.example.refund;

public class RefundService {
    /** Amount to refund: what the customer paid, minus the fee we keep. */
    public long refundCents(Order order) {
        if (order == null) {
            throw new IllegalArgumentException("order is required");
        }
        return order.paidCents() - order.feeCents();
    }
}
`,
  },
  weakTest: {
    'src/test/java/com/example/refund/RefundServiceTest.java': `package com.example.refund;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class RefundServiceTest {
    private final RefundService service = new RefundService();

    @Test
    void refundsPaidAmountMinusFee() {
        assertEquals(9_500, service.refundCents(new Order("A-1", 10_000, 500)));
    }

    @Test
    void refundsZeroFeeOrdersInFull() {
        assertEquals(2_000, service.refundCents(new Order("A-2", 2_000, 0)));
    }
}
`,
  },
  realTest: {
    'src/test/java/com/example/refund/RefundServiceTest.java': `package com.example.refund;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;

class RefundServiceTest {
    private final RefundService service = new RefundService();

    @Test
    void refundsPaidAmountMinusFee() {
        assertEquals(9_500, service.refundCents(new Order("A-1", 10_000, 500)));
    }

    @Test
    void refundsZeroFeeOrdersInFull() {
        assertEquals(2_000, service.refundCents(new Order("A-2", 2_000, 0)));
    }

    @Test
    void rejectsMissingOrderWithClearError() {
        var e = assertThrows(IllegalArgumentException.class, () -> service.refundCents(null));
        assertEquals("order is required", e.getMessage());
    }
}
`,
  },
};

const PY = {
  base: {
    'refunds/__init__.py': '',
    'refunds/service.py': 'def refund_cents(order):\n    """Amount to refund: what the customer paid, minus the fee we keep."""\n    return order["paid_cents"] - order["fee_cents"]\n',
    'tests/__init__.py': '',
    'tests/test_service.py': 'from refunds.service import refund_cents\n\n\ndef test_refunds_paid_minus_fee():\n    assert refund_cents({"paid_cents": 10_000, "fee_cents": 500}) == 9_500\n',
  },
  fix: {
    'refunds/service.py': 'def refund_cents(order):\n    """Amount to refund: what the customer paid, minus the fee we keep."""\n    if order is None:\n        raise ValueError("order is required")\n    return order["paid_cents"] - order["fee_cents"]\n',
  },
  weakTest: {
    'tests/test_service.py': 'from refunds.service import refund_cents\n\n\ndef test_refunds_paid_minus_fee():\n    assert refund_cents({"paid_cents": 10_000, "fee_cents": 500}) == 9_500\n\n\ndef test_zero_fee_refunds_in_full():\n    assert refund_cents({"paid_cents": 2_000, "fee_cents": 0}) == 2_000\n',
  },
  realTest: {
    'tests/test_service.py': 'import pytest\n\nfrom refunds.service import refund_cents\n\n\ndef test_refunds_paid_minus_fee():\n    assert refund_cents({"paid_cents": 10_000, "fee_cents": 500}) == 9_500\n\n\ndef test_zero_fee_refunds_in_full():\n    assert refund_cents({"paid_cents": 2_000, "fee_cents": 0}) == 2_000\n\n\ndef test_missing_order_is_rejected():\n    with pytest.raises(ValueError, match="order is required"):\n        refund_cents(None)\n',
  },
};

const GRADLE_BUILD = {
  'settings.gradle': "rootProject.name = 'refund-service'\n",
  'build.gradle': `plugins {
    id 'java'
}

repositories {
    mavenCentral()
}

dependencies {
    testImplementation 'org.junit.jupiter:junit-jupiter:5.11.4'
    testRuntimeOnly 'org.junit.platform:junit-platform-launcher'
}

test {
    useJUnitPlatform()
}
`,
};

let project = python ? PY : JAVA;
if (gradle) {
  const { 'pom.xml': _pom, ...javaFiles } = JAVA.base;
  project = { ...JAVA, base: { ...GRADLE_BUILD, ...javaFiles } };
}
const preset = python
  ? ['--preset', 'pytest', '--test-command', 'python3 -m pytest -p no:cacheprovider -q {tests} --junitxml={report}']
  : ['--preset', gradle ? 'gradle' : 'maven'];
const title = python ? 'Fix crash on a missing order, added test' : 'Fix NPE in RefundService, added test';

git('init', '-q', '-b', 'main');
write({ '.gitignore': 'target/\nbuild/\n.gradle/\n__pycache__/\n', ...project.base });
git('add', '-A');
git('commit', '-q', '-m', 'Refund service');

git('checkout', '-q', '-b', 'agent/fix-refund-npe');
write({ ...project.fix, ...project.weakTest });
git('add', '-A');
git('commit', '-q', '-m', title);

function receipt(label) {
  console.log(`\n=== ${label} ===\n`);
  const r = spawnSync(process.execPath, [join(root, 'dist/cli.js'), '--base', 'main', ...preset], { cwd: dir, encoding: 'utf8' });
  if (r.status === 2) {
    console.error(r.stderr);
    process.exit(2);
  }
  console.log(r.stdout);
  return r.stdout;
}

const weak = receipt(`Agent commit 1: "${title}"`);
write(project.realTest);
git('add', '-A');
git('commit', '-q', '-m', 'Add a test that fails without the fix');
const proven = receipt('Commit 2: a test that fails without the fix');

if (outDir) {
  mkdirSync(outDir, { recursive: true });
  const suffix = python ? '-python' : gradle ? '-gradle' : '';
  writeFileSync(join(outDir, `demo-weak${suffix}.md`), weak);
  writeFileSync(join(outDir, `demo-proven${suffix}.md`), proven);
  console.log(`Saved receipts to ${outDir}`);
}
rmSync(dir, { recursive: true, force: true });
