const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('module.php', 'utf8');
const match = source.match(/function ignoredElement\(element\) \{[\s\S]*?\n    \}/);
assert.ok(match, 'Find the actual fact-scan exclusion function');
const ignoredElement = vm.runInNewContext('(' + match[0] + ')');

// Mock only the DOM closest contract; check the actual module's selector list.
const elementIn = (...ancestorSelectors) => ({
  closest(selectors) {
    return selectors.split(',').some(s => ancestorSelectors.includes(s.trim())) ? {} : null;
  }
});

test('Biography descendants are excluded from relationship badge scanning', () => {
  assert.equal(ignoredElement(elementIn('.potts-life-story')), true);
});
test('ordinary fact rows remain eligible', () => {
  assert.equal(ignoredElement(elementIn('.wt-fact', '#personal_facts')), false);
});
test('existing navigation exclusions remain intact', () => {
  assert.equal(ignoredElement(elementIn('.wt-family-navigator')), true);
  assert.equal(ignoredElement(elementIn('nav')), true);
  assert.equal(ignoredElement(null), false);
});
