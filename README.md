# Your Job in 2027: The Sharpest Line

Entry for make.fun bounty
[u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)
— one line about what AI does to a job by 2027, judged head-to-head by a
house judge. First place wins $2 in USDC.

## The line

> By 2027, AI will spot the tumor before the radiologist opens the scan, and the radiologist's job will be telling the patient it was right.

138 characters, one sentence, no setup, no second sentence, no explainer.

## Why this job

A radiologist's day is opening scans, reading them, and telling a real
patient what they mean. The line flips that order: the machine finds the
tumor before the human even opens the scan, so the radiologist's remaining
job is delivering the machine's verdict to the patient. That is the twist
only someone who does the work would land on — not "AI takes jobs", but
the expert demoted to messenger.

## How it runs

`main.ts` (Node 22, standard library only) writes the line to
`/output/entry.txt`. Nothing is read, fetched, or randomised; the output
is the same on every run.

```sh
node main.ts
cat /output/entry.txt
```

For a local run without a writable `/output`, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
