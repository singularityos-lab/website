export const sections = [
  {
    id: 'discover',
    title: 'Discover',
    lede: 'What Sinty OS is as a platform, where your app runs, and which technologies it can use.',
    groups: [
      {
        title: 'Platforms',
        items: [
          { t: 'Desktop and laptop', d: 'Windows, menus, pointer and keyboard, scrolling tiling, multiple screens.', s: 'live', href: '/developer/discover/desktop/' },
          { t: 'Tablet', d: 'Touch first, the split keyboard, the same app reshaped for a larger touch screen.', s: 'live', href: '/developer/discover/tablet/' },
          { t: 'Phone', d: 'One shell from desktop to phone, gestures, calls and messages, battery rules.', s: 'live', href: '/developer/discover/phone/' },
          { t: 'TV', d: 'Ten-foot layout, focus with a remote, the TV home and Continue watching.', s: 'live', href: '/developer/discover/tv/' },
          { t: 'Watch', d: 'Faces, the app grid, glanceable layouts and quick settings.', s: 'live', href: '/developer/discover/watch/' },
          { t: 'Boards', d: 'Raspberry Pi, Arduino UNO Q and Jetson: headless and kiosk apps.', s: 'live', href: '/developer/discover/boards/' },
        ],
      },
      {
        title: 'Technologies',
        items: [
          { t: 'libsinty', d: 'The library for windows, settings, privacy and the services of the system.', s: 'live', href: '/developer/reference/libsinty/' },
          { t: 'SIT and Liquid Glass', d: 'The Foundation toolkit, its materials and how apps render.', s: 'live', href: '/developer/reference/sit/' },
          { t: 'Foundation', d: 'The language, its standard library and the package registry.', s: 'live', href: '/developer/discover/foundation/' },
          { t: 'Contracts', d: 'How apps declare what they offer and what they need.', s: 'live', href: '/docs/contracts' },
          { t: 'Widgets', d: 'Resizable widgets for desktop, home and TV.', s: 'live', href: '/docs/widgets' },
          { t: 'Plugins and search providers', d: 'Extend the shell, Spotlight and the global menu.', s: 'live', href: '/docs/plugins' },
          { t: 'App settings', d: 'Expose settings inside system Settings instead of a preferences window.', s: 'live', href: '/docs/exposing-settings' },
          { t: 'Pause, start-up plans, MTS', d: 'How the system pauses, wakes and places your app in memory.', s: 'live', href: '/docs/pause-api' },
          { t: 'Sinty Compute', d: 'Hand heavy work to a nearby device.', s: 'live', href: '/docs/compute-api' },
          { t: 'Devices together', d: 'Move your app to another device, the share sheet, nearby devices and paired screens.', s: 'live', href: '/developer/discover/devices-together/' },
          { t: 'Collaboration', d: 'Real-time co-editing with the system Collab service.', s: 'live', href: '/developer/discover/collaboration/' },
          { t: 'Notifications and permissions', d: 'Notification rules, Focus, permission prompts and the access log.', s: 'live', href: '/developer/discover/notifications-and-permissions/' },
          { t: 'Virtualization and Android apps', d: 'The system microVM, its SDK and Android apps in windows.', s: 'live', href: '/developer/discover/virtualization/' },
          { t: 'Web apps and the web engine', d: 'Installable web apps and what the engine supports.', s: 'live', href: '/docs/web-apps' },
          { t: 'Sinty AI', d: 'System AI providers, the action log and how apps take part.', s: 'live', href: '/developer/discover/sinty-ai/' },
        ],
      },
      {
        title: 'Stay current',
        items: [
          { t: "What's new", d: 'Every developer-facing change, per OS and SDK release.', s: 'live', href: '/developer/discover/whats-new/' },
          { t: 'Developer news', d: 'Articles and announcements for developers only.', s: 'live', href: '/developer/news/' },
          { t: 'Sessions and videos', d: 'Recorded walkthroughs, from first app to system internals.', s: 'live', href: '/developer/discover/sessions-and-videos/' },
        ],
      },
    ],
  },
  {
    id: 'design',
    title: 'Design',
    lede: 'The Human Interface Guidelines and the resources to make an app feel native on every screen.',
    groups: [
      {
        title: 'Human Interface Guidelines',
        items: [
          { t: 'Foundations', d: 'Layout, colour, typography, materials, motion, writing and accessibility.', s: 'live', href: '/developer/design/foundations/' },
          { t: 'App icons', d: 'Real icons you can take apart, with the grid, the light, the sizes and the motion.', s: 'live', href: '/developer/design/app-icons/' },
          { t: 'Patterns', d: 'Bubble navigation, welcome pages, search, empty states, onboarding, settings.', s: 'live', href: '/developer/design/patterns/' },
          { t: 'Components', d: 'Every main widget, live on the page, with when to use it and its code.', s: 'live', href: '/developer/design/components/' },
          { t: 'How sit works', d: 'How the toolkit turns the widgets of your app into pixels, with live drawings.', s: 'live', href: '/docs/sit/' },
          { t: 'Inputs', d: 'Pointer, touch, keyboard, remote, gamepad and the on-screen keyboard.', s: 'live', href: '/developer/design/inputs/' },
          { t: 'Platforms', d: 'What changes on desktop, tablet, phone, TV and watch.', s: 'live', href: '/developer/design/platforms/' },
        ],
      },
      {
        title: 'Resources',
        items: [
          { t: 'Design kit', d: 'What exists to design a screen before writing it: the demo app, tokens and web components.', s: 'live', href: '/developer/design/design-kit/' },
          { t: 'Icon template', d: 'The icon canvas sizes, the grid and how to export.', s: 'live', href: '/developer/design/icon-template/' },
          { t: 'Fonts and symbols', d: 'The system typefaces and the symbolic icon set.', s: 'live', href: '/developer/design/fonts-and-symbols/' },
          { t: 'Theming', d: 'Themes, accent colours and theming third-party apps.', s: 'live', href: '/docs/theming' },
          { t: 'Wallpaper packs', d: 'Packaging static and dynamic wallpapers.', s: 'live', href: '/docs/wallpaper-packs' },
        ],
      },
    ],
  },
  {
    id: 'develop',
    title: 'Develop',
    lede: 'Tools, documentation, sample code and downloads, from the first app to the kernel.',
    groups: [
      {
        title: 'Get started',
        items: [
          { t: 'Set up your Mac, PC or Sinty device', d: 'Install the SDK, enable developer mode and prepare a project.', s: 'live', href: '/developer/develop/set-up/' },
          { t: 'Build your first app', d: 'A guided path from an empty project to an app in the Store.', s: 'live', href: '/developer/develop/first-app/' },
          { t: 'Developing in Sinty OS', d: 'Compile, package as SXI, the signed app format, and test on a device from your computer.', s: 'live', href: '/developer/develop/developing-in-sinty/' },
        ],
      },
      {
        title: 'Tools',
        items: [
          { t: 'Foundation SDK', d: 'Compiler, package manager, test runner, formatter and the MCP server.', s: 'live', href: '/developer/develop/foundation-sdk/' },
          { t: 'Edit', d: 'The editor, projects, debugging and Git.', s: 'live', href: '/docs/apps/edit' },
          { t: 'Playground', d: 'Build and package Foundation apps in Edit.', s: 'live', href: '/developer/develop/playground/' },
          { t: 'Device images', d: 'See your app on every form factor from your desktop, and Sinty OS in a virtual machine.', s: 'live', href: '/developer/develop/device-images/' },
          { t: 'Sinty Debug Bridge', d: 'Pair over Wi-Fi with an on-screen code, shell, install, logs.', s: 'live', href: '/docs/sdb' },
          { t: 'Logs, Monitor, crash reports', d: 'Read logs, profile, and collect crashes from your users.', s: 'live', href: '/developer/develop/logs-and-crashes/' },
        ],
      },
      {
        title: 'Documentation',
        items: [
          { t: 'libsinty reference', d: 'Every public declaration and documentation comment, generated from .fn sources.', s: 'live', href: '/developer/reference/libsinty/' },
          { t: 'SIT reference', d: 'The public Foundation toolkit API, generated from .fn sources.', s: 'live', href: '/developer/reference/sit/' },
          { t: 'Foundation reference', d: 'The standard library and every registry package, generated.', s: 'live', href: '/developer/develop/foundation-reference/' },
          { t: 'System services', d: 'D-Bus interfaces of the system services and their permissions.', s: 'live', href: '/developer/develop/system-services/' },
          { t: 'File formats', d: 'SXI spec, collections, desktop entries, settings, share targets, plugins and widgets.', s: 'live', href: '/developer/develop/file-formats/' },
        ],
      },
      {
        title: 'Learn',
        items: [
          { t: 'Tutorials', d: 'Adaptive apps, widgets, plugins, devices together, collaboration.', s: 'live', href: '/developer/develop/tutorials/' },
          { t: 'Sample code', d: 'The system\'s own apps, with the file to read for each technology.', s: 'live', href: '/developer/develop/sample-code/' },
        ],
      },
      {
        title: 'Downloads',
        items: [
          { t: 'SDK releases', d: 'Foundation SDK for Linux, macOS and Windows, and the Sinty Desktop SDK sysroots.', s: 'live', href: '/developer/develop/sdk-releases/' },
          { t: 'OS images', d: 'Stable, beta and nightly images, device images, release notes.', s: 'live', href: '/download' },
        ],
      },
      {
        title: 'Hardware and the system',
        items: [
          { t: 'Porting guide', d: 'Bring Sinty OS to a new phone or board, written to hand to an assistant too.', s: 'live', href: '/developer/develop/porting-guide/' },
          { t: 'Supported devices', d: 'What runs today and how support is declared.', s: 'live', href: '/docs/os/devices' },
          { t: 'Under the hood', d: 'The compositor, atom, Atom Loops, recovery and the boot chain.', s: 'live', href: '/docs/under-the-hood' },
          { t: 'Build from source', d: 'Repositories, building the desktop and the OS.', s: 'live', href: '/docs/build-from-source' },
        ],
      },
    ],
  },
  {
    id: 'distribute',
    title: 'Distribute',
    lede: 'Package, sign, submit, test with users and publish in the Store.',
    groups: [
      {
        title: 'The Store',
        items: [
          { t: 'How apps reach users', d: 'The two ways into the Store, your own signed collection or Flathub, and how updates arrive.', s: 'live', href: '/developer/distribute/how-apps-reach-users/' },
          { t: 'Product page', d: 'Name, icon, screenshots per form factor, description, localisation.', s: 'live', href: '/developer/distribute/product-page/' },
          { t: 'App Review Guidelines', d: 'What we accept, what we reject and why, before you submit.', s: 'live', href: '/developer/distribute/review-guidelines/' },
        ],
      },
      {
        title: 'Ship',
        items: [
          { t: 'Package as SXI', d: 'The format, the manifest and the sxi tool.', s: 'live', href: '/docs/os/sxi-apps' },
          { t: 'Accounts and organizations', d: 'Who can sign in, how a company gets its own accounts, recovery and handing over an app.', s: 'live', href: '/developer/distribute/organizations/' },
          { t: 'Signing', d: 'Your release keys, delegations and revocation.', s: 'live', href: '/developer/distribute/signing/' },
          { t: 'Submit an app', d: 'Upload, metadata, review status and release.', s: 'live', href: '/developer/distribute/submit/' },
          { t: 'Beta testing', d: 'Beta channels in the Store and invited testers.', s: 'live', href: '/developer/distribute/beta/' },
          { t: 'Updates and versions', d: 'Versioning, phased release, rollback and minimum OS.', s: 'live', href: '/developer/distribute/updates-and-versions/' },
        ],
      },
      {
        title: 'Beyond the Store',
        items: [
          { t: 'Organisations', d: 'Deploy to work and school devices.', s: 'live', href: '/docs/os/organization' },
          { t: 'Pricing and payments', d: 'Free apps and donation links.', s: 'live', href: '/developer/distribute/pricing/' },
        ],
      },
    ],
  },
  {
    id: 'support',
    title: 'Support',
    lede: 'Where to ask, report, and read the rules.',
    groups: [
      {
        title: 'Help',
        items: [
          { t: 'Forums', d: 'GitHub Discussions of the organisation, not open yet, and where to ask in the meantime.', s: 'live', href: '/developer/support/forums/' },
          { t: 'Report a bug', d: 'Feedback on the OS, SDK and Store with logs attached.', s: 'live', href: '/developer/support/report-a-bug/' },
          { t: 'Contact developer relations', d: 'Review appeals, partnerships, hardware support.', s: 'live', href: '/developer/support/contact/' },
          { t: 'System status', d: 'Store, updates feed, registry and signing service.', s: 'live', href: '/developer/support/status/' },
        ],
      },
      {
        title: 'Reference',
        items: [
          { t: 'Release notes', d: 'OS, SDK and Store changes, per release.', s: 'live', href: '/developer/support/release-notes/' },
          { t: 'Agreements', d: 'Developer agreement, Store terms, brand use.', s: 'live', href: '/developer/support/agreements/' },
          { t: 'Contributing to Sinty OS', d: 'Repositories, CLA, code style and reviews.', s: 'live', href: '/docs/contributing' },
          { t: 'Security reports', d: 'How to report a vulnerability privately.', s: 'live', href: '/developer/support/security/' },
        ],
      },
      {
        title: 'For agents',
        items: [
          { t: 'Docs for agents', d: 'llms.txt, every page as Markdown, and the Foundation MCP server.', s: 'live', href: '/developer/support/docs-for-agents/' },
          { t: 'Agent guidelines', d: 'How an assistant should build, test and package a Sinty app.', s: 'live', href: '/developer/support/agent-guidelines/' },
        ],
      },
    ],
  },
  {
    id: 'account',
    title: 'Account',
    lede: 'Your developer account: membership, keys, apps, testers and reports.',
    groups: [
      {
        title: 'Signed-in area',
        items: [
          { t: 'Membership', d: 'Individual or organisation, verification, agreements accepted.', s: 'live', href: '/developer/account/membership/' },
          { t: 'Team', d: 'Members and roles.', s: 'live', href: '/developer/account/team/' },
          { t: 'Keys and delegations', d: 'Publisher keys, delegations, revocation.', s: 'live', href: '/developer/account/keys/' },
          { t: 'Apps', d: 'App records, builds, review status, releases.', s: 'live', href: '/developer/account/apps/' },
          { t: 'Review queue', d: 'Submitted builds waiting for review, for configured reviewers.', s: 'live', href: '/developer/account/review/' },
          { t: 'Testers and devices', d: 'Beta groups and paired test devices.', s: 'live', href: '/developer/account/testers/' },
          { t: 'Crashes and statistics', d: 'Crash reports and installs, opt-in only.', s: 'live', href: '/developer/account/crashes/' },
        ],
      },
    ],
  },
];

export const status = {
  live: 'Exists today',
};
