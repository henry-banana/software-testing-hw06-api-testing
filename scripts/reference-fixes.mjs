// Functional baseline for CI. The upstream run always uses the pinned source.
function replaceOnce(source, before, after) {
  if (source.split(before).length !== 2) {
    throw new Error('Reference change no longer applies to the pinned SUT: ' + before);
  }
  return source.replace(before, after);
}

export function fixReference(source) {
  let result = replaceOnce(source, 'const newAttempts = user.login_attempts + 2;', 'const newAttempts = user.login_attempts + 1;');
  result = replaceOnce(result, 'Date.now() + 180000', 'Date.now() + 30000');
  result = replaceOnce(
    result,
    '      res.json({ message: "Checkout successful", orderId: this.lastID });',
    '      userCarts[userId] = [];\n      res.json({ message: "Checkout successful", orderId: this.lastID });',
  );
  return replaceOnce(
    result,
    '      if (currentStatus === "canceled" && status === "delivered")\n        isValidTransition = true;\n\n',
    '',
  );
}
