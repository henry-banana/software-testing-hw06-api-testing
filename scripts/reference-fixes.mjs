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
    '      res.json({ message: "Login successful", token, user });',
    '      const { password: _p, reset_token: _r, ...safeUser } = user;\n      res.json({ message: "Login successful", token, user: safeUser });',
  );
  result = replaceOnce(
    result,
    [
      'app.post("/api/checkout", authenticateToken, (req, res) => {',
      '  const userId = req.user.id;',
      '  const { total_amount, shipping_address } = req.body;',
      '',
      '  db.run(',
      '    "INSERT INTO orders (user_id, total_amount, status, shipping_address) VALUES (?, ?, ?, ?)",',
      '    [userId, total_amount, "pending", shipping_address],',
      '    function (err) {',
      '      if (err) return res.status(500).json({ error: err.message });',
      '      res.json({ message: "Checkout successful", orderId: this.lastID });',
      '    },',
      '  );',
      '});',
    ].join('\n'),
    [
      'app.post("/api/checkout", authenticateToken, (req, res) => {',
      '  const userId = req.user.id;',
      '  const { shipping_address } = req.body;',
      '  const items = userCarts[userId] || [];',
      '  if (!items.length) return res.status(400).json({ error: "Cart is empty" });',
      '  if (typeof shipping_address !== "string" || !shipping_address.trim()) {',
      '    return res.status(400).json({ error: "Shipping address is required" });',
      '  }',
      '  const serverTotal = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);',
      '',
      '  db.run(',
      '    "INSERT INTO orders (user_id, total_amount, status, shipping_address) VALUES (?, ?, ?, ?)",',
      '    [userId, serverTotal, "pending", shipping_address],',
      '    function (err) {',
      '      if (err) return res.status(500).json({ error: err.message });',
      '      userCarts[userId] = [];',
      '      res.json({ message: "Checkout successful", orderId: this.lastID });',
      '    },',
      '  );',
      '});',
    ].join('\n'),
  );
  result = replaceOnce(
    result,
    'app.put("/api/admin/orders/:id/status", authenticateToken, (req, res) => {\n  const { status } = req.body;',
    'app.put("/api/admin/orders/:id/status", authenticateToken, (req, res) => {\n  if (req.user.role !== "admin") return res.status(403).json({ error: "Forbidden" });\n  const { status } = req.body;',
  );
  return replaceOnce(
    result,
    '      if (currentStatus === "canceled" && status === "delivered")\n        isValidTransition = true;\n\n',
    '',
  );
}
