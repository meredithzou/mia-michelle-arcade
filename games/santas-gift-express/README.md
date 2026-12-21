# Santa’s Gift Express

A touch-first Christmas adventure with three areas:

- **Santa’s deliveries:** Read letters and match each person's two or three requested presents. The elves wrap gifts and add them to Santa’s sack.
- **Santa’s Gift Factory:** Watch the elves build, decorate, and wrap a choice of toys. Pause or resume the production line.
- **Santa’s Sack Sorter:** Open the paper List to see the requested quantities (the conveyor pauses). Drag matching gifts into the sack; let the other toys slide past. Missed required toys reappear. Choose a belt speed or start a different list.

All gameplay and scores are browser-local for the current session. Navigation between the areas preserves the current delivery progress. No account or backend is required.

Run the logic regression test from the repository root:

```sh
node scripts/test_santas_gift_express.cjs
```

The test simulates the gameplay state and pointer handling. Real-touch dragging and visual layout should also be checked on an iPad.
