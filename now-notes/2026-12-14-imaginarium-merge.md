Status: The Imaginarium candidate changes are merged: the Artificial Analysis price snapshot keeps retrieval, recording and source times apart, and its trend posts reconcile acknowledgements. Edge functions here are deployed by hand, so the merge changed nothing in production. Rechecked 2026-12-14: 59 tests across the three affected files pass.

Next: Deploy aa-price-snapshot only after Control Center's trends receiver is live; stop any backfill and reconcile stored snapshots before a new retrieval.
North Star check (2026-12-14): holds.
