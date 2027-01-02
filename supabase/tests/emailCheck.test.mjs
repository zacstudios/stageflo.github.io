import assert from "node:assert/strict";
import test from "node:test";
import { cannotBeEmail, suggestEmail } from "../../src/app/lib/emailCheck.ts";

test("common slips get a suggestion", () => {
  for (const typed of ["gmial.com", "gmai.com", "gmail.con", "gmail.co", "gmail.cm", "gamil.com", "gmaill.com", "gmail", "gmail.in", "gnail.com", "gmali.con", "gmail..com", "gmail.com."]) {
    assert.equal(suggestEmail(`a.person@${typed}`), "a.person@gmail.com", typed);
  }
  assert.equal(suggestEmail("person@yaho.com"), "person@yahoo.com");
  assert.equal(suggestEmail("person@hotmial.com"), "person@hotmail.com");
  assert.equal(suggestEmail("person@outlok.com"), "person@outlook.com");
  assert.equal(suggestEmail("person@mychurch.con"), "person@mychurch.com");
  assert.equal(suggestEmail("person.@gmail.com"), "person@gmail.com");
  assert.equal(suggestEmail("a..person@gmail.com"), "a.person@gmail.com");
});

test("real addresses are left alone", () => {
  for (const domain of ["gmail.com", "mail.com", "ymail.com", "email.com", "yahoo.co.in", "yahoo.in", "outlook.in", "live.in", "googlemail.com", "gmx.com", "me.com", "mychurch.org", "church.co.uk", "example.in", "ipc.org.in"]) {
    assert.equal(suggestEmail(` Person+news@${domain} `), "", domain);
  }
});

test("addresses nobody could accept are spotted", () => {
  for (const bad of ["person", "person@church", ".person@gmail.com", "person.@gmail.com", "a..b@gmail.com", "a@b..com", "a@b,com"]) assert.ok(cannotBeEmail(bad), bad);
  for (const good of ["Person@Gmail.com", "a.b+c@church.co.uk", "o'neil@church.org"]) assert.ok(!cannotBeEmail(good), good);
});
