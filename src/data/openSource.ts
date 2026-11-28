export type Contribution = {
  repo: string;
  prNumber: number;
  issue: number;
  title: string;
  description: string;
  tests?: string;
  prUrl: string;
  status: "Open";
};

export const openSourceProfileUrl = "https://github.com/girish42406";

export const openSourceIntro =
  "My open-source contributions to S-AI-Projects/sqlite: exercise verification, hints and maintenance docs. All pull requests are open for review.";

export const openSource: Contribution[] = [
  {
    repo: "S-AI-Projects/sqlite",
    prNumber: 78,
    issue: 32,
    title: "R08-T029: Tournament reference checker",
    description:
      "Config-driven checker that runs the Tournament reference solution in a temporary copy and rejects failing or empty test runs. Also tests interrupted processes and timeout cleanup.",
    tests: "12/12 tests passed",
    prUrl: "https://github.com/S-AI-Projects/sqlite/pull/78",
    status: "Open",
  },
  {
    repo: "S-AI-Projects/sqlite",
    prNumber: 77,
    issue: 31,
    title: "R08-T028: Wordy verification and maintenance docs",
    description:
      "Verification checks for Wordy, invalid metadata checks, and maintenance documentation.",
    tests: "27/27 enabled tests passed",
    prUrl: "https://github.com/S-AI-Projects/sqlite/pull/77",
    status: "Open",
  },
  {
    repo: "S-AI-Projects/sqlite",
    prNumber: 76,
    issue: 30,
    title: "R08-T027: Binary Search guidance",
    description:
      "Verification checks and added guidance in the exercise instructions.",
    tests: "11/11 tests passed",
    prUrl: "https://github.com/S-AI-Projects/sqlite/pull/76",
    status: "Open",
  },
  {
    repo: "S-AI-Projects/sqlite",
    prNumber: 75,
    issue: 29,
    title: "R08-T026: Saddle Points",
    description: "Verification, an alternative SQL solution and exercise hints.",
    tests: "9/9 tests passed",
    prUrl: "https://github.com/S-AI-Projects/sqlite/pull/75",
    status: "Open",
  },
  {
    repo: "S-AI-Projects/sqlite",
    prNumber: 74,
    issue: 28,
    title: "R08-T025: Line-Up scaling",
    description: "Verification checks and performance benchmarks.",
    tests: "25/25 tests passed",
    prUrl: "https://github.com/S-AI-Projects/sqlite/pull/74",
    status: "Open",
  },
  {
    repo: "S-AI-Projects/sqlite",
    prNumber: 73,
    issue: 27,
    title: "R08-T024: Hamming verification",
    description:
      "Verification for Hamming and clearer SQL aliases in the reference solution.",
    tests: "9/9 tests passed",
    prUrl: "https://github.com/S-AI-Projects/sqlite/pull/73",
    status: "Open",
  },
  {
    repo: "S-AI-Projects/sqlite",
    prNumber: 72,
    issue: 26,
    title: "R08-T023: ETL checks and hints",
    description: "ETL verification checks and exercise hints.",
    prUrl: "https://github.com/S-AI-Projects/sqlite/pull/72",
    status: "Open",
  },
];
