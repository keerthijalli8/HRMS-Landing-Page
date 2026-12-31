import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderRequestNotifications } from '../server/emailTemplates.mjs';

test('demo, trial, and internal notification templates include text and escape dynamic HTML', () => {
  const maliciousName = '<img src=x onerror="alert(1)">';
  const demo = {
    id: 'demo-test', type: 'demo', status: 'Pending Approval', fullName: maliciousName,
    companyName: 'A&B <company>', workEmail: 'person@example.test', phoneNumber: '+91 9876543210',
    preferredDate: '2030-01-15', preferredTimeSlot: '10:30 AM IST',
    productInterest: '<script>run()</script>', additionalRequirements: 'Need a <safe> walkthrough.',
  };
  const demoMessages = renderRequestNotifications(demo, 'sales@example.test');
  assert.equal(demoMessages.length, 2);
  assert.equal(demoMessages[0].kind, 'customer_confirmation');
  assert.equal(demoMessages[1].kind, 'internal_alert');
  for (const message of demoMessages) {
    assert.match(message.html, /Technomold HRMS/);
    assert.ok(message.body.length > 30);
    assert.ok(message.html.includes('&lt;img src=x onerror=&quot;alert(1)&quot;&gt;'));
    assert.ok(message.html.includes('A&amp;B &lt;company&gt;'));
    assert.ok(!message.html.includes('<img src=x'));
    assert.ok(!message.html.includes('<script>run()</script>'));
  }
  assert.match(demoMessages[0].subject, /demo request/);

  const trialMessages = renderRequestNotifications({
    id: 'trial-test', type: 'trial', status: 'Pending Setup', fullName: 'Trial Lead',
    companyName: 'Test Company', workEmail: 'trial@example.test', teamSize: '11–50 employees', plan: 'Professional',
  }, 'sales@example.test');
  assert.equal(trialMessages.length, 2);
  assert.match(trialMessages[0].subject, /trial request/);
  assert.match(trialMessages[0].body, /Professional/);
  assert.match(trialMessages[0].html, /Professional/);
  assert.equal(trialMessages[1].kind, 'internal_alert');
  assert.match(trialMessages[1].body, /Trial Lead/);
});
