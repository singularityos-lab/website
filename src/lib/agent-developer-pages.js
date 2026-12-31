import { sections } from '../data/developer.js';

// Markdown descriptors for the developer pages that are Astro routes rather than
// content collection entries: the portal index, the section landing pages, the
// account pages and the standalone news, support and distribute pages.
// Each descriptor has the shape the endpoints in agent-docs.js read: an id, a
// data.title, a data.description and a Markdown body.

const itemLine = (item) =>
  item.href ? `- [${item.t}](${item.href}): ${item.d}` : `- ${item.t}: ${item.d}`;

// [section].astro renders one landing page per section except account, which has
// its own index page. The descriptor reuses the same sections data.
function sectionLanding(section) {
  const body = section.groups
    .map((group) => [`## ${group.title}`, '', ...group.items.map(itemLine)].join('\n'))
    .join('\n\n');
  return {
    id: `developer/${section.id}`,
    data: { title: section.title, description: section.lede },
    body: `${body}\n`,
  };
}

const staticPages = [
  {
    id: 'developer',
    data: {
      title: 'Developer',
      description:
        'The developer portal of Sinty OS: the first steps and the Discover, Design, Develop, Distribute, Support and Account sections.',
    },
    body: [
      'One app codebase runs on desktop, tablet, phone, TV and watch. The page links to the first steps and to every section of the portal.',
      '',
      '## Start here',
      '',
      '- [Get the SDK](/developer/develop/): Foundation SDK for Linux, macOS and Windows.',
      '- [Build your first app](/developer/develop/first-app/): from an empty project to the Store.',
      '- [Human Interface Guidelines](/developer/design/): make it feel native on every screen.',
      '- [Publish in the Store](/developer/distribute/): package, sign, submit, release.',
      '',
      '## The portal',
      '',
      ...sections.map((s) => `- [${s.title}](/developer/${s.id}/): ${s.lede}`),
      '',
    ].join('\n'),
  },
  {
    id: 'developer/news',
    data: {
      title: 'Developer news',
      description:
        "Articles from the project's news about the libraries, the toolkit, the tools and the platform an app is built on.",
    },
    body: [
      'The page lists every news article tagged for developers, newest first, each with its date, title and description. Every entry links to the article page under /news/.',
      '',
      'All articles, for users and developers, are on the [News](/news/) page.',
      '',
    ].join('\n'),
  },
  {
    id: 'developer/account',
    data: {
      title: 'Account',
      description:
        'Your developer account: membership, team, signing keys, apps, testers and reports. It uses your Sinty account to sign in.',
    },
    body: [
      'The overview of the developer account. The page reads your data from the developer service. If the service is not reachable it says so; if you are not signed in it offers sign-in with your Sinty account.',
      '',
      'If you are not enrolled, it shows a notice to join the developer program. If new agreements are waiting, it asks you to accept them. Then it lists:',
      '',
      '- [Membership](/developer/account/membership/): whether you are enrolled.',
      '- [Team](/developer/account/team/): your teams and your role in each.',
      '- [Keys](/developer/account/keys/): release keys and their delegations.',
      '- [Apps](/developer/account/apps/): Store details, builds, review and release.',
      '- [Testers and devices](/developer/account/testers/): beta groups and test devices.',
      '- [Crashes and statistics](/developer/account/crashes/): opt-in and aggregated only.',
      '',
      'Accounts configured as reviewers also see [Review](/developer/account/review/), the builds waiting for review.',
      '',
    ].join('\n'),
  },
  {
    id: 'developer/account/membership',
    data: {
      title: 'Membership',
      description:
        'Join the developer program: the name reviewers and the Store show, where we reach you, and the agreements you accept.',
    },
    body: [
      'Membership in the developer program. The page reads the published agreements from the developer service and lists each one with its version and whether you have accepted it. Enrolled users can accept a pending agreement here.',
      '',
      'The profile form has:',
      '',
      '- Public name: shown to reviewers and, for a personal team, in the Store.',
      '- Contact email: where the Store writes about reviews and your account. Not shown publicly.',
      '- One checkbox per agreement, to accept it.',
      '',
      'Submitting the form enrols you or saves your profile. After enrolling, the next step is to [create a team](/developer/account/team/).',
      '',
    ].join('\n'),
  },
  {
    id: 'developer/account/team',
    data: {
      title: 'Team',
      description:
        'Apps, keys, test devices and beta groups belong to a team. Invite people with a code and give each one a role.',
    },
    body: [
      'A team owns the apps, keys, test devices and beta groups of its members. You can create a team or join one with an invitation code.',
      '',
      'Creating a team asks for:',
      '',
      '- Identifier: 2 to 40 bytes, a lowercase letter followed by lowercase letters, digits and dashes. It cannot change.',
      '- Name: shown in the Store as the publisher.',
      '- Donation link: optional. Saved with the team but not currently published by the Store; apps are free.',
      '',
      'The team page lists the members with their role and since when. The roles are:',
      '',
      '- owner: everything, including owners',
      '- admin: members, keys, publishing',
      '- developer: apps and builds',
      '- viewer: read only',
      '',
      'Owners and admins can change roles, remove members and create invitation codes. A code works once and expires. The page also shows the activity log of the team, and you can leave a team from the members table.',
      '',
    ].join('\n'),
  },
  {
    id: 'developer/account/keys',
    data: {
      title: 'Keys and delegations',
      description:
        'Register the release keys that sign your builds. The Store countersigns a delegation for each one; your private key never leaves your computer.',
    },
    body: [
      'Release keys sign the builds you upload. Keys belong to a team, so create or join a team first. Registering and revoking keys needs a sign-in confirmed on a Sinty device; the page asks for it when you do either.',
      '',
      'Before you start:',
      '',
      '1. Make a key on your computer with `sxi keygen -o release`. It writes `release.key`, which stays with you, and `release.pub`.',
      '2. Prove you hold it: the page asks the service for a challenge and signs it in your browser with the key file you pick. The file is read on this page only and is never uploaded.',
      '3. Save the delegation: download `release.certs` and `store-root.pub` and pass them to `sxi build` as `-certs` and `-root`.',
      '',
      'The page lists the release keys of your team with their key ID, state and validity. For an active key you can download its delegation again or revoke it; revoking refuses new uploads signed with that key.',
      '',
      'The Store trust table shows the revocation epoch (declare at least this in your SXI spec as `revocation_epoch`), the delegation epoch, the number of revoked keys and the revocation list address.',
      '',
    ].join('\n'),
  },
  {
    id: 'developer/account/apps',
    data: {
      title: 'Apps',
      description:
        "Store details, builds, review and release of your team's apps. Apps are free; team donation links can be saved but are not currently published by the Store.",
    },
    body: [
      'The apps of your team. Apps belong to a team, so create or join a team first. For each app the page lists its builds with version, state, rollout share and upload date.',
      '',
      'Creating an app asks for:',
      '',
      '- Identifier: at least three dot-separated segments, 3 to 128 bytes. Each segment starts with a lowercase letter and ends with a letter or digit. It cannot change.',
      '- Name, a one-line summary, a description, a homepage, a licence as an SPDX identifier, comma-separated categories and an icon address.',
      '',
      'Uploading a build sends a .tar archive of the directory `sxi build` wrote, for example `tar -cf notes.tar -C Notes.sxi .`. The service checks the archive and saves the build as a Draft. See [Submit an app](/developer/distribute/submit/) for the upload limits and checks.',
      '',
      'Build states are Draft, Submitted, In review, Approved, Released, Rejected and Withdrawn. On a build you can:',
      '',
      '- Submit a Draft for review, with notes for the reviewer and an optional minimum system build.',
      '- Release an Approved build to a share of devices, from 10 to 100 percent in steps of ten.',
      '- Change the share of a Released build.',
      '- Withdraw a build in any state except Rejected or Withdrawn.',
      '',
      'The Store details form edits the product page of the app.',
      '',
    ].join('\n'),
  },
  {
    id: 'developer/account/review',
    data: {
      title: 'Review',
      description:
        'Builds waiting for review, ordered by app identifier and build sequence. Take one, check it against the review guidelines, then approve or reject it with a reason the developer sees.',
    },
    body: [
      'The review queue of the Store, for accounts configured as reviewers. Other accounts see a notice that the page is for reviewers only.',
      '',
      'The queue lists every build waiting for review with its app, build sequence, version, state, notes for the reviewer, minimum system build and last update. Read the [App Review Guidelines](/developer/distribute/review-guidelines/) before deciding.',
      '',
      'For a Submitted build you can take it, which marks it in review under your name, or reject it with a reason. For a build already in review you can approve it or reject it with a reason. The reason is shown to the developer.',
      '',
    ].join('\n'),
  },
  {
    id: 'developer/account/testers',
    data: {
      title: 'Testers and devices',
      description:
        'Beta groups give a build to invited testers before review. Paired test devices of your team receive every beta group.',
    },
    body: [
      'Beta testing for the apps of your team, and the groups you test in other teams.',
      '',
      'Groups you test lists every beta group you joined, with the app, the group, the build it gives and its collection address. Join a group with its invitation code; the page then shows the collection address to add on your devices. Joining does not install the app automatically.',
      '',
      'For each app of your team, the page lists its beta groups with the invitation code, the build assigned and the testers. A group can be given any build except Rejected or Withdrawn, including a Draft. You can create a group, remove a tester and change the build of a group.',
      '',
      'Test devices are paired with the team: you ask the service for a challenge, the device signs it with its SDB identity key, and you enter its name, its raw 32-byte Ed25519 public key and the signature, all base64. A paired device receives every beta group of the team, and you can unpair it.',
      '',
      'The flow is described in [Beta testing](/developer/distribute/beta/).',
      '',
    ].join('\n'),
  },
  {
    id: 'developer/account/crashes',
    data: {
      title: 'Crashes and statistics',
      description:
        'Crash reports and install counts from people who chose to share them. Reports carry no identifier of the person or the device, only totals are shown, and a group appears only once enough reports share it.',
    },
    body: [
      'Crash reports and usage counts for the apps of your team. Reports belong to a team, so create or join a team first. Choose the team and the period: the last 7, 30 or 90 days.',
      '',
      'For each app the page shows:',
      '',
      '- Counts by day: crashes, installs, updates and launches.',
      '- Crash groups: signature, version, system, processor and number of reports.',
      '- Usage groups: event, version, system and count.',
      '',
      'Only people who chose to share reports are counted. Reports carry no identifier of the person or the device, a group appears only once enough reports share it, and smaller groups are not shown.',
      '',
    ].join('\n'),
  },
  {
    id: 'developer/support/status',
    data: {
      title: 'System status',
      description:
        'Whether the Store, the update feed, the Foundation Registry and the signing service are working, as checked by the developer service.',
    },
    body: [
      'A public page, no sign-in needed. It reads the status checks of the developer service and shows the overall state, Operational, Degraded, Down or Unknown, with the time it was checked.',
      '',
      'The table lists each checked system with its state, a detail and the answer time in milliseconds. If the service cannot be reached, the page shows that the status is unavailable.',
      '',
    ].join('\n'),
  },
  {
    id: 'developer/support/report-a-bug',
    data: {
      title: 'Report a bug',
      description: 'Use the issue tracker of the project concerned. No feedback form is open on this page.',
    },
    body: [
      'The developer service has no feedback endpoint and no feedback form for this website is open. Report a bug in the issue tracker of the project concerned:',
      '',
      '- [Sinty Desktop, libsinty and Store](https://github.com/singularityos-lab/singularity-desktop/issues): the issue tracker named by the libsinty and Store documentation. Sign in to GitHub to open an issue.',
      '- [SIT](https://github.com/singularityos-lab/sit/issues): public bug reports and feature requests for the Sinty Interface Toolkit.',
      '- [Security reports](/developer/support/security/): use a private security channel, never a public issue, for a vulnerability.',
      '',
      'What to include: a specific title, the component and version, what happened, the steps to reproduce it and what you expected. For SIT, a crash report needs a backtrace with debug symbols and a rendering report needs a screenshot.',
      '',
    ].join('\n'),
  },
  {
    id: 'developer/support/contact',
    data: {
      title: 'Contact developer relations',
      description: 'Developer relations, account help and review appeals are not open yet.',
    },
    body: [
      'The developer service has no contact endpoint. No review appeal, partnership or hardware support process is published here, and account opening and these channels remain undecided.',
      '',
      'The project channels that exist:',
      '',
      '- [Forums and trackers](/developer/support/forums/): issue channels and the status of a general developer forum.',
      '- [Report a bug](/developer/support/report-a-bug/): issue trackers for Sinty Desktop, libsinty and SIT.',
      '- [Security reports](/developer/support/security/): the private SIT advisory channel and the status of a project-wide security contact.',
      '',
    ].join('\n'),
  },
  {
    id: 'developer/distribute/submit',
    data: {
      title: 'Submit an app',
      description: 'The technical flow implemented by the developer service, which is not open for public submission.',
    },
    body: [
      'The developer account and Store submission are not open. The steps below describe the current service implementation, not a public offer or finalized policy. Agreements, brand rules, appeals and the publication date remain undecided. Apps are free in the first version. A team can save an optional donation address, but the Store does not currently publish it. See [How apps reach users](/developer/distribute/how-apps-reach-users/) for current publication options.',
      '',
      '1. Join the developer program: the service checks sign-in, profile details and current agreement acceptance. Legal texts and public enrolment are not published. [Membership](/developer/account/membership/)',
      '2. Create a team: apps, keys and testers belong to a team. Apps are free in the first version, and an optional HTTP or HTTPS donation address can be stored. [Team](/developer/account/team/)',
      '3. Register a release key: make an Ed25519 key with `sxi keygen` and sign the five-minute challenge. Registration needs a strong sign-in. The Store root returns a release delegation. [Keys](/developer/account/keys/)',
      '4. Create the app: use a lowercase reverse-DNS identifier with at least three segments, equal to the SXI spec id. Fill in the Store details people see. [Apps](/developer/account/apps/)',
      '5. Build and sign: raise sequence above every earlier upload, set `revocation_epoch` from `GET /v1/trust`, include a Linux entry for each architecture, then run `sxi build` and tar the bundle directory. [Signing](/developer/distribute/signing/)',
      '6. Upload: send a 1 byte to 64 MiB tar archive with SHA-256 in parts of at most 524,288 bytes. The service checks paths, files, signatures, team key, sequence and epoch, then packs the image as Draft. [Upload checks](/developer/distribute/review-guidelines/)',
      '7. Test it: give a Draft or another build that is not Rejected or Withdrawn to a beta group or paired test devices. Beta distribution does not require review. [Beta testing](/developer/distribute/beta/)',
      '8. Submit for review: submit a Draft with reviewer notes and an optional minimum system build. A reviewer claims it before approval; rejection stores a reason. [Review guidelines](/developer/distribute/review-guidelines/)',
      '9. Release: release an Approved build to 10 to 100 percent in steps of ten. Change the share or withdraw it. Withdrawal does not uninstall devices. [Updates and versions](/developer/distribute/updates-and-versions/)',
      '',
    ].join('\n'),
  },
  {
    id: 'developer/distribute/beta',
    data: {
      title: 'Beta testing',
      description:
        'Give an uploaded build to invited testers and paired devices before stable review. The developer account is not open.',
    },
    body: [
      'Beta groups are not publicly available yet. The service source implements the flow below, but public enrolment, support and the publication date have not been announced.',
      '',
      '## How the service implements it',
      '',
      '1. Create a beta group: a team member with develop permission names the group. The service creates a random invitation code and collection token. Each group has its own collection, signed with the Store index key.',
      '2. Give it a build: a publisher can assign any build except Rejected or Withdrawn, including Draft. The team release key signed the bundle, and upload verification and packing already happened. Assignment checks the state but does not verify the bundle again.',
      '3. Invite testers: a signed-in Sinty account joins with the code and receives the collection address. Add that source on each device. Joining does not install the app automatically.',
      '4. Pair test devices: a device signs a five-minute challenge with its SDB Ed25519 identity key. A later request signed with a timestamp within five minutes returns every beta group of the apps belonging to teams paired with that device.',
      '',
      '## Limits of the current flow',
      '',
      'Rejecting or withdrawing a build does not refresh an existing beta collection. Assign a replacement build to update a group. Removing a tester or withdrawing a build does not remove copies already downloaded.',
      '',
      'The assignment route checks publish permission and build state. It does not repeat upload verification or the strong sign-in check used for stable release.',
      '',
      'Manage groups and devices in [Testers and devices](/developer/account/testers/) when access opens. Stable release goes through review: see [Submit an app](/developer/distribute/submit/).',
      '',
    ].join('\n'),
  },
];

// All developer Astro routes, as descriptors: the static pages above plus one
// landing page per section of src/data/developer.js, except account.
export function developerAgentPages() {
  return [...staticPages, ...sections.filter((s) => s.id !== 'account').map(sectionLanding)];
}
