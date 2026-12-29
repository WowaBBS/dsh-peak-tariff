/**
 * Peak tariff badge — GENERATED FILE, do not edit.
 *
 * Sources live in src/: config.js, presets.js, locales/*.js, schedule.js,
 * store.js, ui.js and plugin.js. Rebuild with `node build.mjs`.
 * The loader serves one artifact per package, so the build concatenates the
 * modules inside the factory below; every module is a normal ES module and its
 * leading `export ` keywords are stripped here.
 */
window.__ModuleLoader__.load({
  id: 'dsh-peak-tariff',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    /** Runtime constants shared by every module. */

    const NS = 'peakTariff'
    /** Shown in the dialog header so a stale window is obvious; the build checks it. */
    const VERSION = '1.10.5'
    /**
     * DSH versions this plugin release was actually checked against. On any other
     * version the plugin still loads (no engines.dsh gate), but the badge dot
     * blinks and the card offers an update.
     */
    const TESTED_DSH = ['0.3.0-rc.3', '0.3.0-rc.4', '0.4.0-rc.1']
    const SETTINGS_KEY = 'dsh-peak-tariff/settings'
    const LEGACY_SETTINGS_KEY = 'dsh-offpeak-badge/settings'
    const STATE_URL = '/peak-tariff/state'
    const POLL_INTERVAL = 5 * 60 * 1000
    const TICK_INTERVAL = 10 * 1000
    const HOVER_LINGER = 150
    const MINUTE = 60_000
    const DAY = 86_400_000

    /** Built-in schedule constants and the provider presets. */

    /** Built-in DeepSeek schedule: UTC minutes from midnight, Monday through Friday. */
    const DEFAULT_WINDOWS = [[60, 240], [360, 600]]
    const DEFAULT_WARN = 60
    const LEAD_TIMES = [0, 15, 30, 45, 60, 90, 120]
    const CURRENCIES = ['USD', 'RUB', 'EUR', 'CNY']
    const PROVIDERS = ['deepseek', 'opencode', 'workbuddy', 'ollama', 'custom']

    /**
     * Provider windows in UTC, from each vendor's published schedule:
     * DeepSeek 01:00-04:00 and 06:00-10:00 (Beijing 09:00-12:00, 14:00-18:00),
     * OpenCode Go the same windows published in UTC, WorkBuddy the same Beijing
     * hours, Ollama Cloud 12:00-18:00 UTC. Only DeepSeek has a price table here.
     */
    const PRESETS = {
      deepseek: { windows: DEFAULT_WINDOWS },
      opencode: { windows: [[60, 240], [360, 600]] },
      workbuddy: { windows: [[60, 240], [360, 600]] },
      ollama: { windows: [[720, 1080]] },
    }

    /** English copy: keys are the contract every other locale must match. */
    const en = {
      'state.peak': 'Peak',
      'state.soon': 'Peak soon',
      'state.off': 'Off-peak',
      'style.peak': 'Peak pricing',
      'style.soon': 'Peak pricing starts soon',
      'style.off': 'Off-peak pricing',
      'windows.utc': 'Peak by UTC, Mon-Fri: {windows}',
      'windows.local': 'Your local time: {windows}',
      'now.peak': 'Peak until {at} - {left} left.',
      'now.soon': 'Peak starts at {at} - {left} left.',
      'now.off': 'Off-peak. Amber from {warnAt} ({warnLeft}), peak from {peakAt} ({peakLeft}).',
      'now.offNoWarn': 'Off-peak. Peak starts at {peakAt} - {peakLeft} left.',
      'label.countdown': '{state} · {left}',
      'short.hours': '{h}h',
      'short.minutes': '{m}m',
      'prices.title': 'Per 1M tokens, {currency}',
      'prices.line': '{model}: in {input} · cache {cache} · out {output}',
      'prices.tariff.peak': 'peak rate',
      'prices.tariff.off': 'off-peak rate (x0.5)',
      'prices.unavailable': 'Prices unavailable: the Host route did not answer.',
      'prices.noRates': 'Exchange rate unavailable - showing US dollars.',
      'prices.providerOnly': 'Prices are known for the DeepSeek API only.',
      'prices.source': 'DeepSeek list prices shipped with this plugin; rate from {source} at {at}.',
      'prices.userSource': 'Your own price table (peak, off-peak is half).',
      'prices.checked': 'Prices checked {at}.',
      'prices.ratesChecked': 'Rates from {source} at {at}.',
      'source.official': 'Schedule: DeepSeek pricing page, checked {at}.',
      'source.checking': 'Schedule: checking the DeepSeek pricing page...',
      'source.builtin': 'Schedule: built-in, the pricing page could not be read.',
      'source.off': 'Schedule: built-in, the check is switched off.',
      'source.preset': 'Schedule: {provider} preset.',
      'source.custom': 'Schedule: custom windows in {zone}.',
      'source.user': 'Schedule: {provider} (defined by you).',
      'source.userInvalid': 'Schedule for {provider} could not be read - using the built-in one.',
      'source.userMissing': 'That provider was removed - using DeepSeek.',
      'hint': 'Settings: General → Peak tariff.',
      'note': 'Chinese public holidays are taken into account (holiday-cn calendar).',
      'left.hoursMinutes': '{h} h {m} min',
      'left.minutes': '{m} min',
      'left.lessMinute': 'less than a minute',
      'aria': '{provider}: {state}, {left} until the next change',
      'settings.title': 'Peak tariff',
      'settings.more': 'More settings…',
      'plugin.badge': 'Plugin',
      'plugin.footer': 'End of the plugin settings.',
      'settings.warn': 'Amber lead time',
      'settings.warnUnit': 'min before peak',
      'settings.warnOff': 'off',
      'settings.countdown': 'Show the countdown in the badge',
      'settings.currency': 'Currency',
      'settings.official': 'Check the schedule against the DeepSeek site',
      'settings.preview': 'Now: {state}, {left} until the next change.',
      'settings.statusChecked': 'Checked {at}.',
      'settings.statusChecking': 'Check in progress...',
      'settings.statusFailed': 'Check failed; the built-in schedule is used.',
      'settings.statusOff': 'Check is off; the built-in schedule is used.',
      'settings.statusPreset': 'Preset schedule, no network check.',
      'settings.statusCustom': 'Custom schedule, no network check.',
      'settings.statusUser': 'Your provider, no network check.',
      'provider.section': 'Providers',
      'provider.label': 'Provider',
      'provider.deepseek': 'DeepSeek API',
      'provider.opencode': 'OpenCode Go',
      'provider.workbuddy': 'WorkBuddy',
      'provider.ollama': 'Ollama Cloud',
      'provider.custom': 'Custom schedule',
      'provider.add': 'Add provider',
      'provider.addTitle': 'New provider',
      'provider.editTitle': 'Edit provider',
      'provider.name': 'Name',
      'provider.model': 'Model id',
      'provider.prices': 'Peak price per 1M (in / cache / out, USD)',
      'provider.hint': 'Your providers live in this browser.',
      'provider.untitled': 'Untitled provider',
      'providers.desc': 'Your own providers. The play button switches to one, the arrows change its place in the Provider list, the last button exports it as JSON.',
      'provider.table.name': 'Name',
      'provider.table.windows': 'Windows',
      'provider.table.zone': 'Zone',
      'provider.table.model': 'Model',
      'provider.table.price': 'Peak, USD/1M',
      'provider.use': 'Use this provider',
      'provider.moveUp': 'Move up',
      'provider.moveDown': 'Move down',
      'provider.exportOne': 'Export this provider',
      'provider.exportAll': 'Export all',
      'provider.import': 'Import',
      'provider.imported': 'Imported providers: {n}',
      'provider.importFailed': 'Could not read that file: expected exported JSON.',
      'provider.empty': 'No providers of your own yet.',
      'provider.editHint': 'Windows as HH:MM-HH:MM, comma separated; UTC or this computer\'s local time. Peak prices are optional USD per 1M tokens, off-peak is half.',
      'action.cancel': 'Cancel',
      'action.save': 'Save',
      'action.edit': 'Edit',
      'action.delete': 'Delete',
      'action.close': 'Close',
      'currency.section': 'Currency',
      'currency.desc': 'The currency prices are shown in. Tick the codes you need here - they become the quick list next to the selector.',
      'currency.edit': 'Edit the list…',
      'currency.waiting': 'Waiting for exchange rates…',
      'currency.choose': 'Choose…',
      'currency.pick': 'Currencies',
      'currency.selected': 'Selected: {n}',
      'currency.filter': 'Filter codes',
      'currency.empty': 'Nothing matches',
      'currency.done': 'Done',
      'refresh.section': 'Refresh',
      'refresh.desc': 'Reads the data again from the source, skipping the six-hour cache.',
      'refresh.scheduleHint': 'Read the DeepSeek pricing page again and update the peak windows.',
      'refresh.pricesHint': 'Read the pricing table again and update the per-model prices.',
      'refresh.ratesHint': 'Ask the exchange-rate endpoint for fresh rates.',
      'refresh.allHint': 'Do all of it: windows, prices and rates.',
      'refresh.schedule': 'Schedule',
      'refresh.prices': 'Prices',
      'refresh.rates': 'Rates',
      'refresh.all': 'Everything',
      'refresh.idle': 'Nothing is refreshing.',
      'refresh.busy': 'Refreshing {kind}…',
      'detail.title': 'Peak tariff - details',
      'custom.label': 'Windows, HH:MM-HH:MM, comma separated',
      'custom.zone': 'Windows are in',
      'zone.utc': 'UTC',
      'zone.local': 'local time',
      'custom.invalid': 'Could not read those windows - using the DeepSeek built-in one.',
    'provider.url': 'Provider page',
    'provider.livePrices': 'from the network',
    'provider.builtinSection': 'Built-in providers',
    'provider.mineSection': 'Your providers',
    'provider.exportTitle': 'Export providers',
    'provider.exportHint': 'Copy this JSON, or save it as a file and import it later.',
    'provider.copy': 'Copy',
    'provider.download': 'Save file',
    'provider.copied': 'Copied to the clipboard',
    'provider.table.source': 'Source',
    'currency.activate': 'Make this the active currency',
    'refresh.target': 'The buttons read: {url}',
    'refresh.targetDeepSeek': 'The buttons read the DeepSeek pricing page.',
    'settings.statusRemote': 'Read from the provider page at {at}.',
    'source.userRemote': 'Schedule: {provider} page, read {at}.',
    'provider.edit': 'Edit this provider',
    'provider.reset': 'Reset to the preset',
    'provider.editBuiltin': 'Edit built-in: {name}',
    'provider.editBuiltinHint': 'Saved as an override of the preset; Reset brings the original back.',
    'model.line': 'Model: {model}',
    'model.unknown': 'not reported by the session',
    'cost.session': 'This session ≈ {amount}',
    'provider.clone': 'Clone',
    'provider.cloned': 'Cloned {name}',
    'holidays.line': 'Chinese holidays: {n} dates, checked {at}.',
    'holidays.builtin': 'Chinese holidays: built-in calendar ({n} dates).',
      'card.settings': 'Settings',
    'update.section': 'Version and updates',
    'update.current': 'Current version: {version}',
    'update.check': 'Check for updates',
    'update.checking': 'Checking…',
    'update.none': 'You are on the latest version.',
    'update.available': 'Version {version} is available.',
    'update.action': 'Update to {version}',
    'update.updating': 'Updating…',
    'update.manual': 'Installed from a local or git source — update it from there.',
    'update.done': 'Updated. Reload the window (F12 → location.reload()) to load the new version.',
    'update.restart': 'Updated. Restart DeepSeek Harness to load the new version.',
    'update.failed': 'Update failed: {reason}',
    'update.error': 'Could not check: {error}',
    'cost.exact': 'Chat cost: {amount} · peak {peak} · off-peak {off}',
    'cost.last': 'Last request: {amount}',
    'compat.untested': 'Not tested with DSH {version} — update the plugin.',
    'compat.noUpdate': 'No newer plugin version is published yet.',
    }

    /** Chinese copy. */
    const zh = {
      'state.peak': '高峰',
      'state.soon': '即将高峰',
      'state.off': '非高峰',
      'style.peak': '高峰计费',
      'style.soon': '即将进入高峰',
      'style.off': '非高峰计费',
      'windows.utc': '高峰（UTC，周一至周五）：{windows}',
      'windows.local': '本地时间：{windows}',
      'now.peak': '高峰持续至 {at}，还剩 {left}。',
      'now.soon': '高峰将于 {at} 开始，还剩 {left}。',
      'now.off': '非高峰。{warnAt} 起提前提醒（{warnLeft}），{peakAt} 起高峰（{peakLeft}）。',
      'now.offNoWarn': '非高峰。高峰将于 {peakAt} 开始，还剩 {peakLeft}。',
      'label.countdown': '{state} · {left}',
      'short.hours': '{h}时',
      'short.minutes': '{m}分',
      'prices.title': '每百万 tokens，{currency}',
      'prices.line': '{model}：输入 {input} · 缓存 {cache} · 输出 {output}',
      'prices.tariff.peak': '高峰价',
      'prices.tariff.off': '非高峰价（×0.5）',
      'prices.unavailable': '价格不可用：Host 路由未响应。',
      'prices.noRates': '汇率不可用，显示美元。',
      'prices.providerOnly': '价格仅对 DeepSeek API 已知。',
      'prices.source': '价格取自插件内置的 DeepSeek 标价；汇率来自 {source}，{at}。',
      'prices.userSource': '你自己的价格表（高峰价，非高峰为其一半）。',
      'prices.checked': '价格核对时间：{at}。',
      'prices.ratesChecked': '汇率来自 {source}，{at}。',
      'source.official': '时段：DeepSeek 定价页，{at} 已核对。',
      'source.checking': '时段：正在核对 DeepSeek 定价页…',
      'source.builtin': '时段：内置，未能读取定价页。',
      'source.off': '时段：内置，已关闭核对。',
      'source.preset': '时段：{provider} 预设。',
      'source.custom': '时段：自定义（{zone}）。',
      'source.user': '时段：{provider}（你自己定义的）。',
      'source.userInvalid': '{provider} 的时段无法解析——使用内置时段。',
      'source.userMissing': '该供应商已被删除——使用 DeepSeek。',
      'hint': '设置：通用 → 高峰时段资费。',
      'note': '已计入中国法定节假日（holiday-cn 日历）。',
      'left.hoursMinutes': '{h} 小时 {m} 分',
      'left.minutes': '{m} 分',
      'left.lessMinute': '不到一分钟',
      'aria': '{provider}：{state}，距下次切换 {left}',
      'settings.title': '高峰时段资费',
      'settings.more': '更多设置…',
    'plugin.badge': '插件',
    'plugin.footer': '插件设置到此结束。',
      'settings.warn': '提前提醒',
      'settings.warnUnit': '分钟',
      'settings.warnOff': '关闭',
      'settings.countdown': '在徽章中显示倒计时',
      'settings.currency': '货币',
      'settings.official': '与 DeepSeek 网站核对时段',
      'settings.preview': '当前：{state}，距下次切换 {left}。',
      'settings.statusChecked': '{at} 已核对。',
      'settings.statusChecking': '正在核对…',
      'settings.statusFailed': '核对失败，使用内置时段。',
      'settings.statusOff': '核对已关闭，使用内置时段。',
      'settings.statusPreset': '预设时段，不做网络核对。',
      'settings.statusCustom': '自定义时段，不做网络核对。',
      'settings.statusUser': '你自己的供应商，不做网络核对。',
      'provider.section': '供应商',
      'provider.label': '供应商',
      'provider.deepseek': 'DeepSeek API',
      'provider.opencode': 'OpenCode Go',
      'provider.workbuddy': 'WorkBuddy',
      'provider.ollama': 'Ollama Cloud',
      'provider.custom': '自定义时段',
      'provider.add': '添加供应商',
      'provider.addTitle': '新供应商',
      'provider.editTitle': '编辑供应商',
      'provider.name': '名称',
      'provider.model': '模型 id',
      'provider.prices': '每百万 tokens 的高峰价（输入 / 缓存 / 输出，USD）',
      'provider.hint': '你的供应商保存在此浏览器中。',
      'provider.untitled': '未命名供应商',
    'providers.desc': '你自己的供应商。「▶」切换到它，箭头调整它在「供应商」列表中的位置，最后一个按钮将它导出为 JSON。',
    'provider.table.name': '名称',
    'provider.table.windows': '时段',
    'provider.table.zone': '基准',
    'provider.table.model': '模型',
    'provider.table.price': '高峰价，USD/1M',
    'provider.use': '使用此供应商',
    'provider.moveUp': '上移',
    'provider.moveDown': '下移',
    'provider.exportOne': '导出此供应商',
    'provider.exportAll': '导出全部',
    'provider.import': '导入',
    'provider.imported': '已导入供应商：{n}',
    'provider.importFailed': '无法读取该文件：需要一个导出的 JSON。',
    'provider.empty': '还没有自己的供应商。',
    'provider.editHint': '时段写作 HH:MM-HH:MM，用逗号分隔；基准为 UTC 或本机时间。高峰价可选，单位为每百万 tokens 的美元，非高峰为一半。',
      'action.cancel': '取消',
      'action.save': '保存',
      'action.edit': '编辑',
      'action.delete': '删除',
      'action.close': '关闭',
      'currency.section': '货币',
    'currency.desc': '价格显示的货币。在这里勾选需要的代码——它们会出现在选择器旁的快速列表里。',
    'currency.edit': '编辑列表…',
      'currency.waiting': '正在等待汇率…',
      'currency.choose': '选择…',
      'currency.pick': '货币',
      'currency.selected': '已选择：{n}',
      'currency.filter': '筛选代码',
      'currency.empty': '没有匹配项',
      'currency.done': '完成',
      'refresh.section': '刷新',
    'refresh.desc': '绕过六小时缓存，从数据源重新读取。',
    'refresh.scheduleHint': '重新读取 DeepSeek 定价页并更新高峰时段。',
    'refresh.pricesHint': '重新读取价格表并更新各模型价格。',
    'refresh.ratesHint': '向汇率接口请求最新汇率。',
    'refresh.allHint': '全部执行：时段、价格与汇率。',
      'refresh.schedule': '时段',
      'refresh.prices': '价格',
      'refresh.rates': '汇率',
      'refresh.all': '全部',
      'refresh.idle': '当前没有刷新任务。',
      'refresh.busy': '正在刷新{kind}…',
      'detail.title': '高峰时段资费——详细设置',
      'custom.label': '时段，HH:MM-HH:MM，逗号分隔',
      'custom.zone': '时段基准',
      'zone.utc': 'UTC',
      'zone.local': '本地时间',
      'custom.invalid': '无法解析这些时段——使用 DeepSeek 内置时段。',
    'provider.url': '供应商页面',
    'provider.livePrices': '来自网络',
    'provider.builtinSection': '内置供应商',
    'provider.mineSection': '你的供应商',
    'provider.exportTitle': '导出供应商',
    'provider.exportHint': '复制这段 JSON，或保存为文件以便之后导入。',
    'provider.copy': '复制',
    'provider.download': '保存文件',
    'provider.copied': '已复制到剪贴板',
    'provider.table.source': '来源',
    'currency.activate': '设为当前货币',
    'refresh.target': '按钮读取：{url}',
    'refresh.targetDeepSeek': '按钮读取 DeepSeek 定价页。',
    'settings.statusRemote': '已于 {at} 从供应商页面读取。',
    'source.userRemote': '时段：{provider} 页面，{at} 读取。',
    'provider.edit': '编辑此供应商',
    'provider.reset': '恢复预设',
    'provider.editBuiltin': '编辑内置：{name}',
    'provider.editBuiltinHint': '保存为预设的覆盖；「恢复」会还原原始值。',
    'model.line': '模型：{model}',
    'model.unknown': '会话未报告',
    'cost.session': '本会话约 {amount}',
    'provider.clone': '克隆',
    'provider.cloned': '已克隆 {name}',
    'holidays.line': '中国节假日：{n} 个日期，{at} 已核对。',
    'holidays.builtin': '中国节假日：内置日历（{n} 个日期）。',
      'card.settings': '设置',
    'update.section': '版本与更新',
    'update.current': '当前版本：{version}',
    'update.check': '检查更新',
    'update.checking': '检查中…',
    'update.none': '已是最新版本。',
    'update.available': '有可用版本 {version}。',
    'update.action': '更新到 {version}',
    'update.updating': '更新中…',
    'update.manual': '从本地或 git 源安装——请从源更新。',
    'update.done': '已更新。刷新窗口（F12 → location.reload()）以加载新版本。',
    'update.restart': '已更新。重启 DeepSeek Harness 以加载新版本。',
    'update.failed': '更新失败：{reason}',
    'update.error': '检查失败：{error}',
    'cost.exact': '聊天费用：{amount} · 高峰 {peak} · 空闲 {off}',
    'cost.last': '上次请求：{amount}',
    'compat.untested': '未在 DSH {version} 上测试——请更新插件。',
    'compat.noUpdate': '尚未发布更新的插件版本。',
    }

    /** Russian copy. */
    const ru = {
      'state.peak': 'Пик',
      'state.soon': 'Скоро пик',
      'state.off': 'Вне пика',
      'style.peak': 'Пиковый тариф',
      'style.soon': 'Скоро пиковый тариф',
      'style.off': 'Непиковый тариф',
      'windows.utc': 'Пик по UTC, пн-пт: {windows}',
      'windows.local': 'По вашему времени: {windows}',
      'now.peak': 'Пик до {at} — осталось {left}.',
      'now.soon': 'Пик начнётся в {at} — осталось {left}.',
      'now.off': 'Непик. С {warnAt} (через {warnLeft}) жёлтый, с {peakAt} (через {peakLeft}) пик.',
      'now.offNoWarn': 'Непик. Пик начнётся в {peakAt} — осталось {peakLeft}.',
      'label.countdown': '{state} · {left}',
      'short.hours': '{h} ч',
      'short.minutes': '{m} мин',
      'prices.title': 'За млн токенов, {currency}',
      'prices.line': '{model}: вход {input} · кэш {cache} · выход {output}',
      'prices.tariff.peak': 'пиковый тариф',
      'prices.tariff.off': 'непиковый тариф (×0.5)',
      'prices.unavailable': 'Цены недоступны: Host-маршрут не ответил.',
      'prices.noRates': 'Курс валют недоступен — показаны доллары.',
      'prices.providerOnly': 'Цены известны только для DeepSeek API.',
      'prices.source': 'Прайс DeepSeek из релиза плагина; курс — {source}, {at}.',
      'prices.userSource': 'Ваша таблица цен; непик — половина пика.',
      'prices.checked': 'Прайс сверен: {at}.',
      'prices.ratesChecked': 'Курс: {source}, {at}.',
      'source.official': 'Расписание: сайт DeepSeek, сверено {at}.',
      'source.checking': 'Расписание: идёт сверка с сайтом DeepSeek…',
      'source.builtin': 'Расписание: встроенное, сайт DeepSeek прочитать не удалось.',
      'source.off': 'Расписание: встроенное, сверка выключена.',
      'source.preset': 'Расписание: пресет {provider}.',
      'source.custom': 'Расписание: свой график ({zone}).',
      'source.user': 'Расписание: {provider} (задан вами).',
      'source.userInvalid': 'График {provider} разобрать не удалось — используется встроенный.',
      'source.userMissing': 'Этот провайдер удалён — используется DeepSeek.',
      'hint': 'Настройки: Общие → «Пиковые часы и тариф».',
      'note': 'Праздники КНР учитываются (календарь holiday-cn).',
      'left.hoursMinutes': '{h} ч {m} мин',
      'left.minutes': '{m} мин',
      'left.lessMinute': 'меньше минуты',
      'aria': '{provider}: {state}, до смены {left}',
      'settings.title': 'Пиковые часы и тариф',
      'settings.more': 'Дополнительные настройки…',
    'plugin.badge': 'Плагин',
    'plugin.footer': 'Конец настроек плагина.',
      'settings.warn': 'Жёлтый за',
      'settings.warnUnit': 'мин до пика',
      'settings.warnOff': 'выкл',
      'settings.countdown': 'Показывать отсчёт в индикаторе',
      'settings.currency': 'Валюта',
      'settings.official': 'Сверять расписание с сайтом DeepSeek',
      'settings.preview': 'Сейчас: {state}, до смены {left}.',
      'settings.statusChecked': 'Сверено {at}.',
      'settings.statusChecking': 'Идёт сверка…',
      'settings.statusFailed': 'Сверка не удалась, используется встроенное расписание.',
      'settings.statusOff': 'Сверка выключена, используется встроенное расписание.',
      'settings.statusPreset': 'Пресет провайдера, без сверки.',
      'settings.statusCustom': 'Свой график, без сверки.',
      'settings.statusUser': 'Ваш провайдер, без сверки.',
      'provider.section': 'Провайдеры',
      'provider.label': 'Провайдер',
      'provider.deepseek': 'DeepSeek API',
      'provider.opencode': 'OpenCode Go',
      'provider.workbuddy': 'WorkBuddy',
      'provider.ollama': 'Ollama Cloud',
      'provider.custom': 'Свой график',
      'provider.add': 'Добавить провайдера',
      'provider.addTitle': 'Новый провайдер',
      'provider.editTitle': 'Правка провайдера',
      'provider.name': 'Название',
      'provider.model': 'Модель',
      'provider.prices': 'Пиковая цена за 1M (вход / кэш / выход, USD)',
      'provider.hint': 'Ваши провайдеры хранятся в этом браузере.',
      'provider.untitled': 'Без названия',
    'providers.desc': 'Ваши провайдеры. «▶» переключает на него, стрелки меняют место в списке «Провайдер», последняя кнопка выгружает его в JSON.',
    'provider.table.name': 'Название',
    'provider.table.windows': 'Окна',
    'provider.table.zone': 'Зона',
    'provider.table.model': 'Модель',
    'provider.table.price': 'Пик, USD/1M',
    'provider.use': 'Использовать этого провайдера',
    'provider.moveUp': 'Выше',
    'provider.moveDown': 'Ниже',
    'provider.exportOne': 'Выгрузить этого провайдера',
    'provider.exportAll': 'Выгрузить список',
    'provider.import': 'Импорт',
    'provider.imported': 'Импортировано провайдеров: {n}',
    'provider.importFailed': 'Не удалось прочитать файл: нужен JSON из экспорта.',
    'provider.empty': 'Своих провайдеров пока нет.',
    'provider.editHint': 'Окна пишутся как ЧЧ:ММ-ЧЧ:ММ через запятую; зона — UTC или время этого компьютера. Пиковые цены необязательны: USD за 1M токенов, непик — половина.',
      'action.cancel': 'Отмена',
      'action.save': 'Сохранить',
      'action.edit': 'Править',
      'action.delete': 'Удалить',
      'action.close': 'Закрыть',
      'currency.section': 'Валюта',
    'currency.desc': 'Валюта, в которой показываются цены. Отметьте нужные коды здесь — они станут быстрым списком рядом с выбором.',
    'currency.edit': 'Изменить список…',
      'currency.waiting': 'Ожидание курсов валют…',
      'currency.choose': 'Выбрать…',
      'currency.pick': 'Валюты',
      'currency.selected': 'Выбрано: {n}',
      'currency.filter': 'Фильтр по коду',
      'currency.empty': 'Ничего не найдено',
      'currency.done': 'Готово',
      'refresh.section': 'Обновление',
    'refresh.desc': 'Перечитывает данные у источника, минуя шестичасовой кэш.',
    'refresh.scheduleHint': 'Перечитать страницу тарифов DeepSeek и обновить окна пика.',
    'refresh.pricesHint': 'Перечитать таблицу цен и обновить цены моделей.',
    'refresh.ratesHint': 'Запросить свежие курсы у источника.',
    'refresh.allHint': 'Сделать всё: окна, цены и курсы.',
      'refresh.schedule': 'Расписание',
      'refresh.prices': 'Прайс',
      'refresh.rates': 'Курсы',
      'refresh.all': 'Всё',
      'refresh.idle': 'Сейчас ничего не обновляется.',
      'refresh.busy': 'Обновление «{kind}»…',
      'detail.title': 'Пиковые часы и тариф — подробности',
      'custom.label': 'Окна, ЧЧ:ММ-ЧЧ:ММ, через запятую',
      'custom.zone': 'Окна заданы в',
      'zone.utc': 'UTC',
      'zone.local': 'местном времени',
      'custom.invalid': 'Не удалось разобрать окна — используется встроенное расписание DeepSeek.',
    'provider.url': 'Страница провайдера',
    'provider.livePrices': 'из сети',
    'provider.builtinSection': 'Встроенные провайдеры',
    'provider.mineSection': 'Свои провайдеры',
    'provider.exportTitle': 'Экспорт провайдеров',
    'provider.exportHint': 'Скопируйте этот JSON или сохраните файлом, чтобы импортировать позже.',
    'provider.copy': 'Копировать',
    'provider.download': 'Сохранить файл',
    'provider.copied': 'Скопировано в буфер обмена',
    'provider.table.source': 'Источник',
    'currency.activate': 'Сделать активной',
    'refresh.target': 'Кнопки читают: {url}',
    'refresh.targetDeepSeek': 'Кнопки читают страницу тарифов DeepSeek.',
    'settings.statusRemote': 'Прочитано со страницы провайдера в {at}.',
    'source.userRemote': 'Расписание: страница {provider}, прочитано {at}.',
    'provider.edit': 'Править этого провайдера',
    'provider.reset': 'Вернуть пресет',
    'provider.editBuiltin': 'Правка встроенного: {name}',
    'provider.editBuiltinHint': 'Сохраняется как переопределение пресета; «Вернуть пресет» восстановит исходное.',
    'model.line': 'Модель: {model}',
    'model.unknown': 'сессия не сообщает',
    'cost.session': 'За сессию ≈ {amount}',
    'provider.clone': 'Клонировать',
    'provider.cloned': 'Клонирован {name}',
    'holidays.line': 'Праздники КНР: {n} дат, сверено {at}.',
    'holidays.builtin': 'Праздники КНР: встроенный календарь ({n} дат).',
      'card.settings': 'Настройки',
    'update.section': 'Версия и обновления',
    'update.current': 'Текущая версия: {version}',
    'update.check': 'Проверить обновления',
    'update.checking': 'Проверка…',
    'update.none': 'Установлена последняя версия.',
    'update.available': 'Доступна версия {version}.',
    'update.action': 'Обновить до {version}',
    'update.updating': 'Обновление…',
    'update.manual': 'Установлен из локального или git-источника — обновите оттуда.',
    'update.done': 'Обновлено. Перезагрузите окно (F12 → location.reload()), чтобы загрузить новую версию.',
    'update.restart': 'Обновлено. Перезапустите DeepSeek Harness, чтобы загрузить новую версию.',
    'update.failed': 'Не удалось обновить: {reason}',
    'update.error': 'Не удалось проверить: {error}',
    'cost.exact': 'Стоимость чата: {amount} · пик {peak} · непик {off}',
    'cost.last': 'Последний запрос: {amount}',
    'compat.untested': 'Плагин не проверялся на DSH {version} — обновите плагин.',
    'compat.noUpdate': 'Более новой версии плагина пока нет.',
    }

    /** Japanese copy. */
    const ja = {
      'state.peak': 'ピーク',
      'state.soon': 'まもなくピーク',
      'state.off': 'オフピーク',
      'style.peak': 'ピーク料金',
      'style.soon': 'まもなくピーク料金',
      'style.off': 'オフピーク料金',
      'windows.utc': 'ピーク時間（UTC、月〜金）：{windows}',
      'windows.local': '現地時間：{windows}',
      'now.peak': 'ピークは {at} まで、残り {left}。',
      'now.soon': 'ピークは {at} 開始、残り {left}。',
      'now.off': 'オフピーク。{warnAt}（{warnLeft}後）から注意色、{peakAt}（{peakLeft}後）からピーク。',
      'now.offNoWarn': 'オフピーク。ピークは {peakAt} 開始、残り {peakLeft}。',
      'label.countdown': '{state} · {left}',
      'short.hours': '{h}時間',
      'short.minutes': '{m}分',
      'prices.title': '100万トークンあたり、{currency}',
      'prices.line': '{model}：入力 {input} · キャッシュ {cache} · 出力 {output}',
      'prices.tariff.peak': 'ピーク料金',
      'prices.tariff.off': 'オフピーク料金（×0.5）',
      'prices.unavailable': '価格を取得できません：Host のルートが応答しませんでした。',
      'prices.noRates': '為替レートを取得できないため、米ドルで表示しています。',
      'prices.providerOnly': '価格は DeepSeek API のみ既知です。',
      'prices.source': 'DeepSeek の定価はプラグイン同梱、為替レートは {source}（{at}）。',
      'prices.userSource': 'あなたの価格表（ピーク価格、オフピークは半額）。',
      'prices.checked': '価格の確認：{at}。',
      'prices.ratesChecked': '為替レート：{source}、{at}。',
      'source.official': 'スケジュール：DeepSeek 料金ページ、{at} に確認。',
      'source.checking': 'スケジュール：DeepSeek 料金ページを確認中…',
      'source.builtin': 'スケジュール：内蔵、料金ページを読み取れませんでした。',
      'source.off': 'スケジュール：内蔵、確認はオフです。',
      'source.preset': 'スケジュール：{provider} のプリセット。',
      'source.custom': 'スケジュール：カスタム（{zone}）。',
      'source.user': 'スケジュール：{provider}（あなたの定義）。',
      'source.userInvalid': '{provider} の時間帯を読み取れません。内蔵を使用します。',
      'source.userMissing': 'このプロバイダーは削除されました。DeepSeek を使用します。',
      'hint': '設定：一般 →「ピーク料金」。',
      'note': '中国の祝日を考慮しています（holiday-cn カレンダー）。',
      'left.hoursMinutes': '{h} 時間 {m} 分',
      'left.minutes': '{m} 分',
      'left.lessMinute': '1分未満',
      'aria': '{provider}：{state}、次回切り替えまで {left}',
      'settings.title': 'ピーク料金',
      'settings.more': '詳細設定…',
    'plugin.badge': 'プラグイン',
    'plugin.footer': 'プラグイン設定はここまでです。',
      'settings.warn': '注意色にする時間',
      'settings.warnUnit': '分前',
      'settings.warnOff': 'オフ',
      'settings.countdown': 'バッジに残り時間を表示',
      'settings.currency': '通貨',
      'settings.official': 'DeepSeek サイトとスケジュールを照合',
      'settings.preview': '現在：{state}、次回切り替えまで {left}。',
      'settings.statusChecked': '{at} に確認済み。',
      'settings.statusChecking': '確認中…',
      'settings.statusFailed': '確認に失敗しました。内蔵スケジュールを使用します。',
      'settings.statusOff': '確認はオフです。内蔵スケジュールを使用します。',
      'settings.statusPreset': 'プリセットのスケジュール（ネット確認なし）。',
      'settings.statusCustom': 'カスタムスケジュール（ネット確認なし）。',
      'settings.statusUser': 'あなたのプロバイダー（ネット確認なし）。',
      'provider.section': 'プロバイダー',
      'provider.label': 'プロバイダー',
      'provider.deepseek': 'DeepSeek API',
      'provider.opencode': 'OpenCode Go',
      'provider.workbuddy': 'WorkBuddy',
      'provider.ollama': 'Ollama Cloud',
      'provider.custom': 'カスタムスケジュール',
      'provider.add': 'プロバイダーを追加',
      'provider.addTitle': '新しいプロバイダー',
      'provider.editTitle': 'プロバイダーを編集',
      'provider.name': '名前',
      'provider.model': 'モデル id',
      'provider.prices': '100万トークンあたりのピーク価格（入力 / キャッシュ / 出力、USD）',
      'provider.hint': 'あなたのプロバイダーはこのブラウザに保存されます。',
      'provider.untitled': '無題のプロバイダー',
    'providers.desc': 'あなたのプロバイダーです。「▶」で切り替え、矢印で「プロバイダー」一覧内の位置を変更、最後のボタンで JSON に書き出します。',
    'provider.table.name': '名前',
    'provider.table.windows': '時間帯',
    'provider.table.zone': '基準',
    'provider.table.model': 'モデル',
    'provider.table.price': 'ピーク USD/1M',
    'provider.use': 'このプロバイダーを使う',
    'provider.moveUp': '上へ',
    'provider.moveDown': '下へ',
    'provider.exportOne': 'このプロバイダーを書き出す',
    'provider.exportAll': 'すべて書き出す',
    'provider.import': '読み込み',
    'provider.imported': '読み込んだプロバイダー：{n}',
    'provider.importFailed': 'ファイルを読み取れません。書き出した JSON が必要です。',
    'provider.empty': 'まだ自分のプロバイダーはありません。',
    'provider.editHint': '時間帯は HH:MM-HH:MM をカンマ区切りで。基準は UTC かこの PC の現地時間。ピーク価格は任意（100万トークンあたり USD、オフピークは半額）。',
      'action.cancel': 'キャンセル',
      'action.save': '保存',
      'action.edit': '編集',
      'action.delete': '削除',
      'action.close': '閉じる',
      'currency.section': '通貨',
    'currency.desc': '価格を表示する通貨です。ここで必要なコードにチェックを入れると、選択欄の横のクイックリストになります。',
    'currency.edit': 'リストを編集…',
      'currency.waiting': '為替レートを待っています…',
      'currency.choose': '選択…',
      'currency.pick': '通貨',
      'currency.selected': '選択中：{n}',
      'currency.filter': 'コードで絞り込む',
      'currency.empty': '一致するものがありません',
      'currency.done': '完了',
      'refresh.section': '更新',
    'refresh.desc': '6時間のキャッシュを飛ばして取得元から読み直します。',
    'refresh.scheduleHint': 'DeepSeek の料金ページを読み直し、ピーク時間を更新します。',
    'refresh.pricesHint': '料金表を読み直し、モデル別の価格を更新します。',
    'refresh.ratesHint': '為替レートの取得元に最新のレートを問い合わせます。',
    'refresh.allHint': '時間帯・価格・レートをすべて実行します。',
      'refresh.schedule': 'スケジュール',
      'refresh.prices': '価格',
      'refresh.rates': '為替',
      'refresh.all': 'すべて',
      'refresh.idle': '更新中の項目はありません。',
      'refresh.busy': '{kind}を更新中…',
      'detail.title': 'ピーク料金 — 詳細',
      'custom.label': '時間帯（HH:MM-HH:MM、カンマ区切り）',
      'custom.zone': '時間帯の基準',
      'zone.utc': 'UTC',
      'zone.local': '現地時間',
      'custom.invalid': '時間帯を読み取れません。DeepSeek の内蔵スケジュールを使用します。',
    'provider.url': 'プロバイダーのページ',
    'provider.livePrices': 'ネットから',
    'provider.builtinSection': '組み込みプロバイダー',
    'provider.mineSection': 'あなたのプロバイダー',
    'provider.exportTitle': 'プロバイダーを書き出す',
    'provider.exportHint': 'この JSON をコピーするか、ファイルとして保存して後で読み込んでください。',
    'provider.copy': 'コピー',
    'provider.download': 'ファイルに保存',
    'provider.copied': 'クリップボードにコピーしました',
    'provider.table.source': '取得元',
    'currency.activate': 'この通貨を有効にする',
    'refresh.target': '取得元：{url}',
    'refresh.targetDeepSeek': 'DeepSeek の料金ページから取得します。',
    'settings.statusRemote': '{at} にプロバイダーのページから取得。',
    'source.userRemote': 'スケジュール：{provider} のページ、{at} 取得。',
    'provider.edit': 'このプロバイダーを編集',
    'provider.reset': 'プリセットに戻す',
    'provider.editBuiltin': '組み込みを編集：{name}',
    'provider.editBuiltinHint': 'プリセットの上書きとして保存されます。「プリセットに戻す」で元に戻ります。',
    'model.line': 'モデル：{model}',
    'model.unknown': 'セッションから未報告',
    'cost.session': 'このセッション ≈ {amount}',
    'provider.clone': '複製',
    'provider.cloned': '{name} を複製しました',
    'holidays.line': '中国の祝日：{n} 日分、{at} に確認。',
    'holidays.builtin': '中国の祝日：内蔵カレンダー（{n} 日分）。',
      'card.settings': '設定',
    'update.section': 'バージョンと更新',
    'update.current': '現在のバージョン：{version}',
    'update.check': '更新を確認',
    'update.checking': '確認中…',
    'update.none': '最新バージョンです。',
    'update.available': 'バージョン {version} が利用可能です。',
    'update.action': '{version} に更新',
    'update.updating': '更新中…',
    'update.manual': 'ローカルまたは git ソースからインストールされています。そちらで更新してください。',
    'update.done': '更新しました。ウィンドウを再読み込み（F12 → location.reload()）してください。',
    'update.restart': '更新しました。DeepSeek Harness を再起動してください。',
    'update.failed': '更新に失敗しました：{reason}',
    'update.error': '確認に失敗しました：{error}',
    'cost.exact': 'チャット費用：{amount} · ピーク {peak} · オフピーク {off}',
    'cost.last': '最新のリクエスト：{amount}',
    'compat.untested': 'DSH {version} では未検証です — プラグインを更新してください。',
    'compat.noUpdate': '新しいプラグインバージョンはまだ公開されていません。',
    }

    /** Pure schedule arithmetic: phases, transitions, window parsing, and which windows apply. */

    // --- schedule core ------------------------------------------------------

    function utcParts(at) {
      const date = new Date(at)
      return {
        day: date.getUTCDay(),
        minute: date.getUTCHours() * 60 + date.getUTCMinutes(),
      }
    }

    /** UTC midnight of the instant's day. */
    function utcMidnight(at) {
      const date = new Date(at)
      return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
    }

    /**
     * @param holidays - optional list of UTC dates (YYYY-MM-DD) that are Chinese
     *   public holidays: the price is off-peak for the whole day, so a weekday in
     *   that list has no peak window. The list stays empty while the calendar could
     *   not be read.
     */
    function phaseOf(at, windows, warnMinutes, holidays) {
      const { day, minute } = utcParts(at)
      if (day === 0 || day === 6) return 'off'
      if (Array.isArray(holidays) && holidays.length > 0 && holidays.includes(new Date(at).toISOString().slice(0, 10))) return 'off'
      for (const [start, end] of windows) {
        if (minute >= start && minute < end) return 'peak'
        if (warnMinutes > 0 && minute >= start - warnMinutes && minute < start) return 'soon'
      }
      return 'off'
    }

    /** Instants where the phase may change: day starts and every window edge. */
    function boundariesFrom(at, windows, warnMinutes) {
      const midnight = utcMidnight(at)
      const offsets = [0]
      for (const [start, end] of windows) {
        if (warnMinutes > 0) offsets.push(start - warnMinutes)
        offsets.push(start, end)
      }
      const result = []
      // A stretch of Chinese holidays can hide peak windows for more than a week
      // (National Day plus weekends), so look two weeks ahead.
      for (let day = 0; day <= 14; day += 1) {
        for (const offset of offsets) result.push(midnight + day * DAY + offset * MINUTE)
      }
      return result.sort((left, right) => left - right)
    }

    /** The next instant whose phase differs from the current one. */
    function nextTransition(at, windows, warnMinutes, holidays) {
      const current = phaseOf(at, windows, warnMinutes, holidays)
      for (const candidate of boundariesFrom(at, windows, warnMinutes)) {
        if (candidate <= at) continue
        if (phaseOf(candidate, windows, warnMinutes, holidays) !== current) return candidate
      }
      return at + DAY
    }

    /** The next instant a peak window opens, regardless of the current phase. */
    function nextPeakStart(at, windows, holidays) {
      for (const candidate of boundariesFrom(at, windows, 0)) {
        if (candidate > at && phaseOf(candidate, windows, 0, holidays) === 'peak' && phaseOf(candidate - MINUTE, windows, 0, holidays) !== 'peak') {
          return candidate
        }
      }
      return at + DAY
    }

    /**
     * Read "HH:MM-HH:MM, ..." into UTC-minute windows. A pair whose end is not
     * after its start is one window crossing midnight and is split in two.
     */
    function parseCustom(text) {
      const windows = []
      for (const match of String(text ?? '').matchAll(/(\d{1,2}):(\d{2})\s*[-\u2013\u2014]\s*(\d{1,2}):(\d{2})/g)) {
        const start = Number(match[1]) * 60 + Number(match[2])
        const end = Number(match[3]) * 60 + Number(match[4])
        if (start > 1439 || end > 1440 || start === end) continue
        if (start < end) windows.push([start, end])
        else {
          windows.push([start, 1440])
          if (end > 0) windows.push([0, end])
        }
      }
      return windows
    }

    /** Shift local-minute windows into UTC using the local offset at `at`. */
    function toUtcWindows(windows, offsetMinutes) {
      const shift = (minute) => (((minute - offsetMinutes) % 1440) + 1440) % 1440
      const result = []
      for (const [start, end] of windows) {
        const utcStart = shift(start)
        const utcEnd = shift(end)
        if (utcStart < utcEnd) result.push([utcStart, utcEnd])
        else {
          result.push([utcStart, 1440])
          if (utcEnd > 0) result.push([0, utcEnd])
        }
      }
      return result
    }

    /** Local-minus-UTC offset in minutes for one instant (Samara = 240). */
    function localOffset(at) {
      return -new Date(at).getTimezoneOffset()
    }

    /** Which provider serves a model: a user provider's model id, else DeepSeek. */
    function modelProvider(model, current) {
      if (typeof model !== 'string' || model === '') return undefined
      const users = Array.isArray(current.customProviders) ? current.customProviders : []
      const match = users.find((entry) => entry.model === model)
      if (match !== undefined) return `user:${match.id}`
      if (model.toLowerCase().includes('deepseek')) return 'deepseek'
      return undefined
    }

    /** A user-defined provider by id, or undefined. */
    function findUserProvider(current, id) {
      const list = Array.isArray(current.customProviders) ? current.customProviders : []
      return list.find((entry) => entry?.id === id)
    }

    /** Halve a peak price row into the off-peak row. */
    function halve(price) {
      return {
        input: price.input / 2,
        cacheRead: price.cacheRead / 2,
        output: price.output / 2,
      }
    }

    /**
     * Which windows and which prices apply to the current settings. Pure: the
     * caller passes the live Host state and the instant used for local shifts.
     * @returns windows, a kind for the components to localize, and a price set.
     */
    function resolveSchedule(current, state, at) {
      const provider = current.provider
      const overrides = current.overrides !== null && typeof current.overrides === 'object' ? current.overrides : {}
      const override = overrides[provider]
      // A built-in provider may be overridden; the override wins over its preset and
      // over the fetched DeepSeek page.
      if (PRESETS[provider] !== undefined && override !== undefined
        && typeof override.windows === 'string' && override.windows.trim() !== '') {
        const typedOverride = parseCustom(override.windows)
        if (typedOverride.length > 0) {
          const price = override.price
          const priced = price !== null && price !== undefined && typeof price.input === 'number' && typeof price.output === 'number'
          return {
            windows: override.zone === 'local' ? toUtcWindows(typedOverride, localOffset(at)) : typedOverride,
            kind: 'preset-override',
            provider,
            zone: override.zone === 'local' ? 'local' : 'utc',
            prices: priced
              ? {
                source: 'user',
                models: [{
                  id: typeof override.model === 'string' && override.model !== '' ? override.model : provider,
                  peak: { input: price.input, cacheRead: price.cacheRead ?? price.input, output: price.output },
                  off: halve({ input: price.input, cacheRead: price.cacheRead ?? price.input, output: price.output }),
                }],
              }
              : null,
          }
        }
      }
      if (provider === 'custom') {
        const typed = parseCustom(current.customWindows)
        if (typed.length === 0) return { windows: DEFAULT_WINDOWS, kind: 'custom-invalid', prices: null }
        return {
          windows: current.customZone === 'local' ? toUtcWindows(typed, localOffset(at)) : typed,
          kind: 'custom',
          zone: current.customZone,
          prices: null,
        }
      }
      if (typeof provider === 'string' && provider.startsWith('user:')) {
        const user = findUserProvider(current, provider.slice('user:'.length))
        if (user === undefined) return { windows: DEFAULT_WINDOWS, kind: 'user-missing', prices: null }
        const remote = state.remote !== null && state.remote !== undefined && user.url !== undefined
          && user.url !== '' && state.remote.url === user.url ? state.remote : null
        if (remote !== null && Array.isArray(remote.windows) && remote.windows.length > 0) {
          return {
            windows: remote.windows,
            kind: 'user-remote',
            providerName: user.name,
            checkedAt: Number(remote.checkedAt) || 0,
            prices: Array.isArray(remote.models) && remote.models.length > 0
              ? { source: 'official', models: remote.models }
              : null,
          }
        }
        const typed = parseCustom(user.windows)
        if (typed.length === 0) return { windows: DEFAULT_WINDOWS, kind: 'user-invalid', providerName: user.name, prices: null }
        const price = user.price
        const priced = price !== null && price !== undefined && typeof price.input === 'number' && typeof price.output === 'number'
        return {
          windows: user.zone === 'local' ? toUtcWindows(typed, localOffset(at)) : typed,
          kind: 'user',
          providerName: user.name,
          zone: user.zone,
          prices: priced
            ? {
              source: 'user',
              models: [{
                id: user.model ?? user.name,
                peak: { input: price.input, cacheRead: price.cacheRead ?? price.input, output: price.output },
                off: halve({ input: price.input, cacheRead: price.cacheRead ?? price.input, output: price.output }),
              }],
            }
            : null,
        }
      }
      if (provider === 'deepseek') {
        if (!current.checkOfficial) return { windows: DEFAULT_WINDOWS, kind: 'off', prices: state.prices ?? null }
        if (state.windowsSource === 'official') {
          return { windows: state.windows, kind: 'official', checkedAt: state.windowsCheckedAt, prices: state.prices ?? null }
        }
        if (!state.loaded) return { windows: DEFAULT_WINDOWS, kind: 'checking', prices: state.prices ?? null }
        return { windows: DEFAULT_WINDOWS, kind: 'builtin', prices: state.prices ?? null }
      }
      const preset = PRESETS[provider] ?? PRESETS.deepseek
      return { windows: preset.windows, kind: 'preset', provider, prices: null }
    }

    /** Normalize one provider entry; undefined when it is unusable. */
    function normalizeProviderEntry(entry) {
      if (entry === null || typeof entry !== 'object') return undefined
      const name = typeof entry.name === 'string' ? entry.name.trim() : ''
      if (name === '') return undefined
      const base = normalizeOverrideEntry(entry)
      return {
        name,
        windows: base === undefined ? '' : base.windows,
        zone: base === undefined ? 'utc' : base.zone,
        model: base === undefined ? '' : base.model,
        url: base === undefined ? '' : base.url,
        price: base === undefined ? null : base.price,
      }
    }

    /** Normalize a built-in provider override; the name is the preset's. */
    function normalizeOverrideEntry(entry) {
      if (entry === null || typeof entry !== 'object') return undefined
      const price = entry.price !== null && typeof entry.price === 'object'
        && typeof entry.price.input === 'number' && typeof entry.price.output === 'number'
        ? {
          input: entry.price.input,
          output: entry.price.output,
          cacheRead: typeof entry.price.cacheRead === 'number' ? entry.price.cacheRead : undefined,
        }
        : null
      const windows = typeof entry.windows === 'string' ? entry.windows.trim() : ''
      const model = typeof entry.model === 'string' ? entry.model.trim() : ''
      const url = typeof entry.url === 'string' ? entry.url.trim() : ''
      if (windows === '' && model === '' && url === '' && price === null) return undefined
      return {
        windows,
        zone: entry.zone === 'local' ? 'local' : 'utc',
        model,
        url,
        price,
      }
    }

    /**
     * Read an exported providers payload: a list, `{ providers: [...] }`, or one
     * provider object.
     * @returns providers, or an error code: `json`, `shape` or `empty`.
     */
    function parseProvidersPayload(text) {
      let data
      try {
        data = JSON.parse(String(text))
      } catch {
        return { error: 'json' }
      }
      let raw
      if (Array.isArray(data)) raw = data
      else if (Array.isArray(data?.providers)) raw = data.providers
      else if (data?.provider !== undefined) raw = [data.provider]
      else if (data !== null && typeof data === 'object' && typeof data.name === 'string') raw = [data]
      else return { error: 'shape' }
      const providers = raw.map(normalizeProviderEntry).filter((entry) => entry !== undefined)
      if (providers.length === 0) return { error: 'empty' }
      const overrides = {}
      if (data !== null && typeof data === 'object' && data.overrides !== null && typeof data.overrides === 'object' && !Array.isArray(data.overrides)) {
        for (const [id, value] of Object.entries(data.overrides)) {
          const clean = normalizeOverrideEntry(value)
          if (clean !== undefined) overrides[id] = clean
        }
      }
      return { providers, overrides }
    }

    // --- end schedule core --------------------------------------------------

    /** Settings persistence and the live Host state the UI subscribes to. */
    const DEFAULT_SETTINGS = {
      provider: 'deepseek',
      customWindows: '',
      customZone: 'utc',
      customProviders: [],
      overrides: {},
      /** Currencies offered in the quick select, in the user's order. */
      currencies: [...CURRENCIES],
      warnMinutes: DEFAULT_WARN,
      labelCountdown: true,
      currency: 'USD',
      checkOfficial: true,
    }

    /** Normalize a stored record: unknown providers, zones and currencies fall back. */
    function normalizeSettings(raw) {
      const merged = { ...DEFAULT_SETTINGS, ...(raw ?? {}) }
      if (!Array.isArray(merged.customProviders)) merged.customProviders = []
      merged.customProviders = merged.customProviders.flatMap((entry) => {
        if (entry === null || typeof entry !== 'object' || typeof entry.id !== 'string') return []
        const clean = normalizeProviderEntry(entry)
        return clean === undefined ? [] : [{ id: entry.id, ...clean }]
      })
      const provider = merged.provider
      const known = PROVIDERS.includes(provider)
        || (typeof provider === 'string' && provider.startsWith('user:') && merged.customProviders.some((entry) => `user:${entry.id}` === provider))
      const overrides = {}
      if (merged.overrides !== null && typeof merged.overrides === 'object' && !Array.isArray(merged.overrides)) {
        for (const [id, value] of Object.entries(merged.overrides)) {
          const clean = normalizeOverrideEntry(value)
          if (clean !== undefined) overrides[id] = clean
        }
      }
      merged.overrides = overrides
      if (!known) merged.provider = 'deepseek'
      if (merged.customZone !== 'local') merged.customZone = 'utc'
      const codes = Array.isArray(merged.currencies)
        ? merged.currencies.filter((code) => typeof code === 'string' && /^[A-Z]{3}$/.test(code))
        : []
      const unique = [...new Set(codes)]
      merged.currencies = unique.length > 0 ? unique : [...CURRENCIES]
      if (typeof merged.currency !== 'string' || !/^[A-Z]{3}$/.test(merged.currency)) merged.currency = 'USD'
      return merged
    }

    function readSettings() {
      try {
        let raw = localStorage.getItem(SETTINGS_KEY)
        if (raw === null) {
          const legacy = localStorage.getItem(LEGACY_SETTINGS_KEY)
          if (legacy !== null) {
            localStorage.setItem(SETTINGS_KEY, legacy)
            localStorage.removeItem(LEGACY_SETTINGS_KEY)
            raw = legacy
          }
        }
        return normalizeSettings(JSON.parse(raw ?? '{}'))
      } catch {
        return { ...DEFAULT_SETTINGS }
      }
    }

    let settings = readSettings()
    const settingsListeners = new Set()

    function setSettings(patch) {
      settings = normalizeSettings({ ...settings, ...patch })
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
      } catch {
        /* private mode: keep the in-memory value */
      }
      for (const listener of settingsListeners) listener()
    }

    function subscribeSettings(listener) {
      settingsListeners.add(listener)
      return () => { settingsListeners.delete(listener) }
    }

    function useSettings() {
      return React.useSyncExternalStore(subscribeSettings, () => settings, () => settings)
    }

    /** A stable id for a user provider; the name is presentation only. */
    function newProviderId() {
      return `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
    }

    function addUserProvider(entry) {
      setSettings({ customProviders: [...settings.customProviders, entry] })
      return `user:${entry.id}`
    }

    function updateUserProvider(id, entry) {
      setSettings({
        customProviders: settings.customProviders.map((item) => (item.id === id ? { ...item, ...entry } : item)),
      })
    }

    function removeUserProvider(id) {
      const provider = settings.provider === `user:${id}` ? 'deepseek' : settings.provider
      setSettings({
        provider,
        customProviders: settings.customProviders.filter((item) => item.id !== id),
      })
    }

    /** Move one provider by `delta` places in the list; out-of-range moves are no-ops. */
    function moveUserProvider(id, delta) {
      const list = [...settings.customProviders]
      const index = list.findIndex((item) => item.id === id)
      const target = index + delta
      if (index < 0 || target < 0 || target >= list.length) return
      const [item] = list.splice(index, 1)
      list.splice(target, 0, item)
      setSettings({ customProviders: list })
    }

    /** Append imported providers under fresh ids; returns how many were added. */
    function importProviders(entries, overrides) {
      const added = entries.map((entry) => ({ id: newProviderId(), ...entry }))
      const patch = { customProviders: [...settings.customProviders, ...added] }
      if (overrides !== undefined && Object.keys(overrides).length > 0) {
        patch.overrides = { ...settings.overrides, ...overrides }
      }
      setSettings(patch)
      return added.length
    }

    /** Save or clear the override of a built-in provider. */
    function setProviderOverride(id, entry) {
      const clean = normalizeOverrideEntry(entry)
      const overrides = { ...settings.overrides }
      if (clean === undefined) delete overrides[id]
      else overrides[id] = clean
      setSettings({ overrides })
    }

    // --- live state (official schedule, prices, rates) ------------------------

    const initialLive = {
      loaded: false,
      windows: DEFAULT_WINDOWS,
      windowsSource: 'builtin',
      windowsCheckedAt: 0,
      windowsError: null,
      prices: null,
      rates: null,
      ratesSource: null,
      ratesCheckedAt: 0,
      ratesError: null,
      remote: null,
      /** Chinese public holidays (UTC dates) from the Host calendar. */
      holidays: [],
      holidaysSource: null,
      holidaysCheckedAt: 0,
      /** DSH version reported by the Host (`DSH_INSTALL_DIR/package.json`), or null. */
      dshVersion: null,
      refreshing: null,
    }

    let live = initialLive
    const liveListeners = new Set()

    function publishLive(next) {
      live = next
      for (const listener of liveListeners) listener()
    }

    function subscribeLive(listener) {
      liveListeners.add(listener)
      return () => { liveListeners.delete(listener) }
    }

    function useLive() {
      return React.useSyncExternalStore(subscribeLive, () => live, () => live)
    }

    /**
     * Read the Host route.
     * @param refresh - omitted for the cached read, or `schedule` / `rates` / `all`
     *   to make the Host bypass its cache.
     */
    async function refreshLive(refresh, target) {
      const query = []
      if (refresh !== undefined) query.push(`refresh=${refresh}`)
      if (typeof target === 'string' && target !== '') query.push(`url=${encodeURIComponent(target)}`)
      const url = query.length === 0 ? STATE_URL : `${STATE_URL}?${query.join('&')}`
      publishLive({ ...live, refreshing: refresh ?? live.refreshing })
      try {
        const response = await fetch(url, { headers: { accept: 'application/json' } })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const body = await response.json()
        publishLive({
          loaded: true,
          windows: Array.isArray(body.windows) && body.windows.length > 0 ? body.windows : DEFAULT_WINDOWS,
          windowsSource: body.windowsSource === 'official' ? 'official' : 'builtin',
          windowsCheckedAt: Number(body.windowsCheckedAt) || 0,
          windowsError: body.windowsError ?? null,
          prices: body.prices ?? null,
          rates: body.rates ?? null,
          ratesSource: body.ratesSource ?? null,
          ratesCheckedAt: Number(body.ratesCheckedAt) || 0,
          ratesError: body.ratesError ?? null,
          remote: body.remote ?? null,
          holidays: Array.isArray(body.holidays?.dates) ? body.holidays.dates : live.holidays,
          holidaysSource: body.holidays?.source ?? live.holidaysSource,
          holidaysCheckedAt: Number(body.holidays?.checkedAt) || live.holidaysCheckedAt,
          dshVersion: typeof body.dshVersion === 'string' ? body.dshVersion : live.dshVersion,
          refreshing: null,
        })
      } catch (error) {
        publishLive({
          ...live,
          loaded: true,
          refreshing: null,
          windowsError: live.windowsError ?? (error instanceof Error ? error.message : String(error)),
        })
      }
    }

    /** Every currency the Host reported, USD first. */
    function currencyList(state) {
      const codes = state.rates === null || state.rates === undefined ? [] : Object.keys(state.rates)
      const unique = new Set(['USD', ...CURRENCIES, ...codes])
      return [...unique].sort((left, right) => (left === 'USD' ? -1 : right === 'USD' ? 1 : left.localeCompare(right)))
    }

    /** Formatting helpers, styles, the composer badge, the settings row and its dialog. */
    function localeTag() {
      if (typeof document === 'undefined') return undefined
      return document.documentElement.lang === '' ? undefined : document.documentElement.lang
    }

    function clock(at) {
      const options = { hour: '2-digit', minute: '2-digit', hour12: false }
      try {
        return new Intl.DateTimeFormat(localeTag(), options).format(new Date(at))
      } catch {
        return new Date(at).toISOString().slice(11, 16)
      }
    }

    /** Format a window list as "05:00–08:00, 10:00–14:00" for any count. */
    function windowsText(pairs) {
      return pairs.map(([start, end]) => `${start}–${end}`).join(', ')
    }

    function utcWindows(windows) {
      const text = (minute) => {
        const hours = Math.floor(minute / 60)
        return `${String(hours).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`
      }
      return windows.map(([start, end]) => [text(start), text(end)])
    }

    function localWindows(at, windows) {
      const midnight = utcMidnight(at)
      return windows.map(([start, end]) => [clock(midnight + start * MINUTE), clock(midnight + end * MINUTE)])
    }

    function leftText(ms, t) {
      if (ms < MINUTE) return t('left.lessMinute')
      const minutes = Math.floor(ms / MINUTE)
      const hours = Math.floor(minutes / 60)
      const rest = minutes % 60
      if (hours === 0) return t('left.minutes', { m: rest })
      return t('left.hoursMinutes', { h: hours, m: rest })
    }

    /** Compact duration with an explicit unit, so it never reads as a clock time. */
    function compactLeft(ms, t) {
      const total = Math.max(0, Math.floor(ms / MINUTE))
      const hours = Math.floor(total / 60)
      const minutes = total % 60
      if (hours === 0) return t('short.minutes', { m: minutes })
      if (minutes === 0) return t('short.hours', { h: hours })
      return `${t('short.hours', { h: hours })} ${t('short.minutes', { m: minutes })}`
    }

    function money(value, currency) {
      try {
        return new Intl.NumberFormat(localeTag(), {
          style: 'currency',
          currency,
          maximumFractionDigits: value < 1 ? 3 : 2,
        }).format(value)
      } catch {
        return `${value} ${currency}`
      }
    }

    const TINTS = {
      peak: 'var(--dsw-alias-state-error-primary)',
      soon: 'var(--dsw-alias-state-warn-primary)',
      off: 'var(--dsw-alias-state-success-primary)',
    }

    const rootStyle = { position: 'relative', display: 'inline-flex', flex: 'none' }

    function triggerStyle(open) {
      return {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        flex: 'none',
        margin: 0,
        padding: '1px 8px',
        border: 'none',
        borderRadius: 'var(--dsw-radius-sm)',
        background: open ? 'var(--dsw-alias-interactive-bg-hover)' : 'transparent',
        color: open ? 'var(--dsw-alias-label-secondary)' : 'var(--dsw-alias-label-tertiary)',
        fontFamily: 'inherit',
        fontSize: 'var(--dsh-content-font-size-secondary, 13px)',
        fontVariantNumeric: 'tabular-nums',
        lineHeight: 'calc(20px + var(--dsh-content-font-delta-secondary, 0px))',
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        anchorName: '--dsh-peak-tariff',
      }
    }

    function dotStyle(phase, open) {
      return {
        width: '8px',
        height: '8px',
        flex: 'none',
        borderRadius: '999px',
        background: TINTS[phase],
        boxShadow: open ? `0 0 0 3px color-mix(in srgb, ${TINTS[phase]} 22%, transparent)` : 'none',
      }
    }

    // Fixed positioning anchored to the trigger, so no scrolling ancestor can
    // clip the card and it never pushes the composer layout around.
    const panelStyle = {
      position: 'fixed',
      positionAnchor: '--dsh-peak-tariff',
      left: 'anchor(left)',
      bottom: 'calc(anchor(top) + 6px)',
      zIndex: 1100,
      boxSizing: 'border-box',
      width: 'min(380px, calc(100vw - 24px))',
      maxHeight: 'min(420px, 60vh)',
      overflowY: 'auto',
      padding: '12px',
      border: '0.5px solid var(--dsw-alias-border-l1)',
      borderRadius: 'var(--dsw-radius-lg)',
      background: 'var(--dsw-specific-menu, var(--dsw-alias-bg-overlay))',
      backdropFilter: 'var(--dsw-menu-backdrop-filter)',
      boxShadow: 'var(--dsw-elevation-prominent)',
      color: 'var(--dsw-alias-label-secondary)',
      fontSize: '12px',
      lineHeight: '20px',
      textAlign: 'left',
      whiteSpace: 'normal',
    }

    const headingStyle = { margin: '0 0 4px', color: 'var(--dsw-alias-label-primary)', fontWeight: 500 }
    const faint = { color: 'var(--dsw-alias-label-tertiary)' }
    const noteStyle = { margin: '6px 0 0', ...faint }
    const controlStyle = {
      font: 'inherit',
      fontSize: '13px',
      color: 'var(--dsw-alias-label-primary)',
      background: 'var(--dsw-alias-bg-layer-2)',
      border: '0.5px solid var(--dsw-alias-border-l2)',
      borderRadius: 'var(--dsw-radius-sm)',
      padding: '2px 6px',
    }
    const rowStyle = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '4px 0' }
    const labelStyle = { color: 'var(--dsw-alias-label-primary)', fontSize: '13px' }

    /** The price rows for one resolved schedule, already in the chosen currency. */
    function PriceBlock({ prices, phase, currency, rates, ratesSource, t }) {
      if (prices === null || prices === undefined) return null
      const rate = currency === 'USD' ? 1 : rates?.[currency]
      const displayCurrency = rate === undefined ? 'USD' : currency
      const convert = (value) => value * (rate ?? 1)
      const models = Array.isArray(prices.models) ? prices.models : []
      if (models.length === 0) return null
      const tariff = phase === 'peak' ? 'peak' : 'off'
      const checkedAt = Number(prices.checkedAt) || 0
      return h(
        'div',
        { style: { marginTop: '6px', paddingTop: '6px', borderTop: '0.5px solid var(--dsw-alias-border-l1)' } },
        h('div', { style: { color: 'var(--dsw-alias-label-primary)' } }, t('prices.title', { currency: displayCurrency })),
        h('div', { style: faint }, t(`prices.tariff.${tariff}`)),
        ...models.map((model) => {
          const row = model[tariff] ?? model.peak
          return h(
            'div',
            { key: model.id, style: { fontVariantNumeric: 'tabular-nums' } },
            t('prices.line', {
              model: model.id,
              input: money(convert(row.input), displayCurrency),
              cache: money(convert(row.cacheRead), displayCurrency),
              output: money(convert(row.output), displayCurrency),
            }),
          )
        }),
        rate === undefined ? h('div', { style: faint }, t('prices.noRates')) : null,
        h('div', { style: faint }, prices.source === 'user'
          ? t('prices.userSource')
          : t('prices.source', {
            source: ratesSource ?? 'open.er-api.com',
            at: checkedAt > 0 ? clock(checkedAt) : '—',
          })),
      )
    }

    /** The session's selected model id from the durable selection projection. */
    function readSelectedModel(selection) {
      if (selection === null || typeof selection !== 'object') return undefined
      const candidates = [selection.model, selection.selected?.model, selection.lastUsed?.model]
      for (const value of candidates) {
        if (typeof value === 'string' && value !== '') return value
      }
      return undefined
    }

    function PeakTariffBadge({ t, useProjection, useSession }) {
      const [now, setNow] = React.useState(() => Date.now())
      const [open, setOpen] = React.useState(false)
      const [pinned, setPinned] = React.useState(false)
      const [detailOpen, setDetailOpen] = React.useState(false)
      const closeTimer = React.useRef(undefined)
      const current = useSettings()
      const state = useLive()
      const [sessionCost, setSessionCost] = React.useState(null)
      const sessionId = typeof useSession === 'function' ? useSession((snapshot) => snapshot?.sessionId) : undefined
      const dshVersion = typeof state.dshVersion === 'string' && state.dshVersion !== '' ? state.dshVersion : null
      const untested = dshVersion !== null && !TESTED_DSH.includes(dshVersion)
      const [blinkOn, setBlinkOn] = React.useState(true)
      const [compatUpdate, setCompatUpdate] = React.useState(null)
      const [compatBusy, setCompatBusy] = React.useState(false)

      React.useEffect(() => {
        const timer = setInterval(() => { setNow(Date.now()) }, TICK_INTERVAL)
        return () => { clearInterval(timer) }
      }, [])

      // On a DSH version this release was not checked against, the dot blinks.
      React.useEffect(() => {
        if (!untested) { setBlinkOn(true); return }
        const timer = setInterval(() => { setBlinkOn(value => !value) }, 700)
        return () => { clearInterval(timer) }
      }, [untested])

      // Then the card asks the Host for the latest plugin version and offers an
      // update right there.
      React.useEffect(() => {
        if (!untested || !open || compatUpdate !== null) return
        let cancelled = false
        setCompatBusy(true)
        fetch('/peak-tariff/update', { headers: { accept: 'application/json' } })
          .then((response) => response.json())
          .then((body) => { if (!cancelled) setCompatUpdate(body) })
          .catch((error) => { if (!cancelled) setCompatUpdate({ error: String(error) }) })
          .finally(() => { if (!cancelled) setCompatBusy(false) })
        return () => { cancelled = true }
      }, [untested, open, compatUpdate])

      const applyCompatUpdate = () => {
        setCompatBusy(true)
        fetch('/peak-tariff/update?apply=1', { headers: { accept: 'application/json' } })
          .then((response) => response.json())
          .then((body) => { setCompatUpdate(body) })
          .catch(() => { setCompatUpdate({ application: 'reloaded' }) })
          .finally(() => { setCompatBusy(false) })
      }

      // Exact chat cost from the session log, fetched as soon as the session is
      // known and refreshed every 30 s and on every card open. Until it arrives (or
      // when the log is unavailable) the card keeps the rough estimate.
      const costBucket = Math.floor(now / 30000)
      React.useEffect(() => {
        if (typeof sessionId !== 'string' || sessionId === '') return
        let cancelled = false
        fetch('/peak-tariff/session-cost?session=' + encodeURIComponent(sessionId), { headers: { accept: 'application/json' } })
          .then((response) => response.json())
          .then((body) => { if (!cancelled) setSessionCost(body) })
          .catch(() => { /* keep the estimate */ })
        return () => { cancelled = true }
      }, [open, sessionId, costBucket])

      // Hover opens; the short linger lets the pointer cross the gap into the card,
      // which cancels the pending close on its own mouseenter.
      const cancelClose = () => {
        if (closeTimer.current !== undefined) {
          clearTimeout(closeTimer.current)
          closeTimer.current = undefined
        }
      }
      const scheduleClose = () => {
        cancelClose()
        closeTimer.current = setTimeout(() => {
          closeTimer.current = undefined
          if (!pinned) setOpen(false)
        }, HOVER_LINGER)
      }
      React.useEffect(() => () => { cancelClose() }, [])

      const projectionOf = typeof useProjection === 'function' ? useProjection : undefined
      const selection = projectionOf === undefined ? undefined : projectionOf('modelSelection')
      const selectedModel = readSelectedModel(selection)
      const autoProvider = modelProvider(selectedModel, current)
      const effective = autoProvider === undefined ? current : { ...current, provider: autoProvider }
      const resolved = resolveSchedule(effective, state, now)
      const windows = resolved.windows
      const warn = Math.max(0, Number(current.warnMinutes) || 0)
      const holidays = Array.isArray(state.holidays) ? state.holidays : []
      const phase = phaseOf(now, windows, warn, holidays)
      const changeAt = nextTransition(now, windows, warn, holidays)
      const left = leftText(Math.max(0, changeAt - now), t)
      const label = t(`state.${phase}`)
      const providerName = resolved.providerName ?? t(`provider.${effective.provider}`)

      let line
      if (phase === 'peak') {
        line = t('now.peak', { at: clock(changeAt), left })
      } else if (phase === 'soon') {
        line = t('now.soon', { at: clock(changeAt), left })
      } else {
        const peakAt = nextPeakStart(now, windows, holidays)
        const peakLeft = leftText(Math.max(0, peakAt - now), t)
        line = warn > 0
          ? t('now.off', { warnAt: clock(changeAt), warnLeft: left, peakAt: clock(peakAt), peakLeft })
          : t('now.offNoWarn', { peakAt: clock(peakAt), peakLeft })
      }

      const utc = utcWindows(windows)
      const local = localWindows(now, windows)
      const kind = resolved.kind

      // Session cost: the durable token totals priced at the current tariff.
      const totals = projectionOf === undefined ? undefined : projectionOf('tokenUsage')
      let costLine = null
      /** Short amount shown right after the countdown in the badge itself. */
      let badgeAmount = null
      if (totals !== undefined && totals !== null && resolved.prices !== null && resolved.prices !== undefined) {
        const models = Array.isArray(resolved.prices.models) ? resolved.prices.models : []
        const priced = models.find((model) => model.id === selectedModel) ?? models[0]
        if (priced !== undefined) {
          const set = phase === 'peak' ? priced.peak : priced.off
          const input = Number(totals.uncachedInputTokens) || 0
          const cacheRead = Number(totals.cacheReadTokens) || 0
          const cacheWrite = Number(totals.cacheWriteTokens) || 0
          const output = Number(totals.outputTokens) || 0
          if (input + cacheRead + cacheWrite + output > 0) {
            const usd = (input * set.input + cacheRead * set.cacheRead + cacheWrite * set.input + output * set.output) / 1e6
            const rate = current.currency === 'USD' ? 1 : state.rates?.[current.currency]
            const displayCurrency = rate === undefined ? 'USD' : current.currency
            badgeAmount = money(usd * (rate ?? 1), displayCurrency)
            costLine = t('cost.session', { amount: badgeAmount })
          }
        }
      }
      // Exact chat cost from the session log: every step at its own minute's tariff.
      let exactLine = null
      let exactLast = null
      if (sessionCost !== null && sessionCost.ok === true && typeof sessionCost.usd === 'number') {
        const exactRate = current.currency === 'USD' ? 1 : state.rates?.[current.currency]
        const exactCurrency = exactRate === undefined ? 'USD' : current.currency
        const fmt = (usd) => money(usd * (exactRate ?? 1), exactCurrency)
        exactLine = t('cost.exact', {
          amount: fmt(sessionCost.usd),
          peak: fmt(sessionCost.peakUsd ?? 0),
          off: fmt(sessionCost.offUsd ?? 0),
        })
        badgeAmount = fmt(sessionCost.usd)
        if (sessionCost.last !== null && sessionCost.last !== undefined && typeof sessionCost.last.usd === 'number') {
          exactLast = t('cost.last', { amount: fmt(sessionCost.last.usd) })
        }
      }
      let sourceLine
      if (kind === 'off') sourceLine = t('source.off')
      else if (kind === 'official') sourceLine = t('source.official', { at: clock(resolved.checkedAt) })
      else if (kind === 'checking') sourceLine = t('source.checking')
      else if (kind === 'preset') sourceLine = t('source.preset', { provider: providerName })
      else if (kind === 'custom') sourceLine = t('source.custom', { zone: t(`zone.${resolved.zone}`) })
      else if (kind === 'custom-invalid') sourceLine = t('custom.invalid')
      else if (kind === 'user') sourceLine = t('source.user', { provider: providerName })
      else if (kind === 'user-remote') sourceLine = t('source.userRemote', { provider: providerName, at: clock(resolved.checkedAt) })
      else if (kind === 'user-invalid') sourceLine = t('source.userInvalid', { provider: providerName })
      else if (kind === 'user-missing') sourceLine = t('source.userMissing')
      else sourceLine = t('source.builtin')

      const toggle = () => {
        cancelClose()
        setPinned(value => !value)
        setOpen(value => !value)
      }
      const close = () => {
        setPinned(false)
        setOpen(false)
      }
      // The dot already carries the state colour, so the trigger shows only the
      // countdown and the chat cost: "0:45 · $1.71".
      const compact = compactLeft(Math.max(0, changeAt - now), t)
      const text = current.labelCountdown
        ? (badgeAmount === null ? compact : `${compact} · ${badgeAmount}`)
        : (badgeAmount === null ? compact : badgeAmount)

      return h(
        React.Fragment,
        null,
        h(
        'div',
        {
          style: rootStyle,
          onMouseEnter: () => { cancelClose(); setOpen(true) },
          onMouseLeave: scheduleClose,
          onBlur: (event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) close()
          },
        },
        h(
          'button',
          {
            type: 'button',
            style: triggerStyle(open),
            'aria-label': t('aria', { provider: providerName, state: label, left }),
            'aria-expanded': open,
            onClick: toggle,
            onKeyDown: (event) => {
              if (event.key === 'Escape') close()
            },
          },
          h('span', { style: { ...dotStyle(phase, open), opacity: untested && !blinkOn ? 0.2 : 1 }, 'aria-hidden': 'true' }),
          h('span', null, text),
        ),
        open
          ? h(
            'div',
            {
              style: panelStyle,
              role: 'dialog',
              'aria-label': `${providerName}: ${t(`style.${phase}`)}`,
              onMouseEnter: () => { cancelClose(); setOpen(true) },
              onMouseLeave: scheduleClose,
            },
            h('div', { style: headingStyle }, `${providerName} · ${t(`style.${phase}`)}`),
            untested
              ? h('div', {
                style: {
                  margin: '4px 0 8px', padding: '6px 8px', borderRadius: 'var(--dsw-radius-sm)',
                  border: '1px solid color-mix(in srgb, currentColor 25%, transparent)',
                  background: 'color-mix(in srgb, currentColor 8%, transparent)',
                  color: 'var(--dsw-alias-label-primary)',
                },
              },
              h('div', null, t('compat.untested', { version: dshVersion })),
              compatUpdate === null
                ? h('div', { style: faint }, t('update.checking'))
                : (compatUpdate.error !== undefined && compatUpdate.error !== null
                  ? h('div', { style: faint }, t('update.error', { error: String(compatUpdate.error) }))
                  : compatUpdate.updateAvailable === true
                    ? (compatUpdate.mode === null
                      ? h('div', { style: faint }, t('update.manual'))
                      : (compatUpdate.application !== undefined && compatUpdate.application !== null
                        ? h('div', { style: faint }, compatUpdate.application === 'applied' || compatUpdate.application === 'reloaded'
                          ? t('update.done')
                          : compatUpdate.application === 'restart-required'
                            ? t('update.restart')
                            : t('update.failed', { reason: compatUpdate.error ?? compatUpdate.application }))
                        : h('button', {
                          type: 'button', style: { ...controlStyle, cursor: 'pointer', marginTop: '4px' }, disabled: compatBusy,
                          onClick: applyCompatUpdate,
                        }, compatBusy ? t('update.updating') : t('update.action', { version: compatUpdate.latest }))))
                    : h('div', { style: faint }, t('compat.noUpdate'))))
              : null,
            h('div', null, t('windows.utc', { windows: windowsText(utc) })),
            h('div', { style: faint }, t('windows.local', { windows: windowsText(local) })),
            h('div', { style: { marginTop: '4px', color: 'var(--dsw-alias-label-primary)' } }, line),
            h('div', { style: faint }, t('model.line', { model: selectedModel === undefined ? t('model.unknown') : selectedModel })),
            exactLine === null
              ? (costLine === null ? null : h('div', { style: faint }, costLine))
              : h('div', { style: faint }, exactLine),
            exactLast === null ? null : h('div', { style: faint }, exactLast),
            h(PriceBlock, {
              prices: resolved.prices,
              phase,
              currency: current.currency,
              rates: state.rates,
              ratesSource: state.ratesSource,
              t,
            }),
            h('div', { style: noteStyle }, sourceLine),
            h('div', { style: noteStyle }, t('note')),
            h('button', {
              type: 'button',
              style: { ...controlStyle, cursor: 'pointer', fontSize: '12px', padding: '1px 8px', marginTop: '6px' },
              title: t('hint'),
              onClick: (event) => { event.stopPropagation(); setDetailOpen(true) },
            }, '⚙ ' + t('card.settings')),
          )
          : null,
        ),
        detailOpen ? h(DetailDialog, { t, onClose: () => { setDetailOpen(false) } }) : null,
      )
    }

    /** One labelled control row inside the settings dialog. */
    function Field({ label, children }) {
      return h(
        'div',
        { style: { ...rowStyle, alignItems: 'flex-start' } },
        h('span', { style: { ...labelStyle, paddingTop: '2px' } }, label),
        h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', justifyContent: 'flex-end' } }, children),
      )
    }

    /** The provider editor: list, add, edit and delete user providers. */
    function ProviderEditor({ t, current, state }) {
      const [editing, setEditing] = React.useState(null)
      const [notice, setNotice] = React.useState('')
      const [exportState, setExportState] = React.useState(null)
      const fileRef = React.useRef(null)
      const exportRef = React.useRef(null)

      const overrides = current.overrides !== null && typeof current.overrides === 'object' ? current.overrides : {}
      const overrideOf = (id) => (overrides[id] === undefined ? null : overrides[id])

      const presetWindows = (id) => windowsText(utcWindows(PRESETS[id] === undefined ? DEFAULT_WINDOWS : PRESETS[id].windows))
      const overrideWindows = (entry) => {
        if (entry === null || typeof entry.windows !== 'string' || entry.windows.trim() === '') return ''
        const typed = parseCustom(entry.windows)
        return typed.length === 0 ? entry.windows : windowsText(utcWindows(typed))
      }

      /** Editor draft for a new provider (id null) or an existing one. */
      const blank = () => ({ id: null, overrideId: null, name: '', windows: '', zone: 'utc', model: '', url: '', input: '', output: '', cacheRead: '' })

      const startAdd = () => { setEditing(blank()) }

      const startEditUser = (provider) => {
        setEditing({
          id: provider.id,
          overrideId: null,
          name: provider.name,
          windows: provider.windows,
          zone: provider.zone,
          model: provider.model ?? '',
          url: provider.url ?? '',
          input: provider.price === null ? '' : String(provider.price.input ?? ''),
          output: provider.price === null ? '' : String(provider.price.output ?? ''),
          cacheRead: provider.price === null || provider.price.cacheRead === undefined ? '' : String(provider.price.cacheRead),
        })
      }

      const startEditOverride = (id, name) => {
        const entry = overrideOf(id)
        setEditing({
          id: null,
          overrideId: id,
          name,
          windows: entry !== null && entry.windows !== '' ? entry.windows : presetWindows(id),
          zone: entry === null ? 'utc' : entry.zone,
          model: entry === null ? '' : entry.model,
          url: entry === null ? '' : entry.url,
          input: entry === null || entry.price === null ? '' : String(entry.price.input ?? ''),
          output: entry === null || entry.price === null ? '' : String(entry.price.output ?? ''),
          cacheRead: entry === null || entry.price === null || entry.price.cacheRead === undefined ? '' : String(entry.price.cacheRead),
        })
      }

      const save = () => {
        const draft = editing
        if (draft === null) return
        const price = draft.input.trim() === '' || draft.output.trim() === ''
          ? null
          : {
            input: Number(draft.input),
            output: Number(draft.output),
            cacheRead: draft.cacheRead.trim() === '' ? undefined : Number(draft.cacheRead),
          }
        const entry = { windows: draft.windows, zone: draft.zone, model: draft.model.trim(), url: draft.url.trim(), price }
        if (draft.overrideId !== null) {
          setProviderOverride(draft.overrideId, entry)
          setEditing(null)
          return
        }
        const name = draft.name.trim() === '' ? t('provider.untitled') : draft.name.trim()
        if (draft.id === null) {
          const id = newProviderId()
          const provider = addUserProvider({ id, name, ...entry })
          setSettings({ provider })
        } else {
          updateUserProvider(draft.id, { name, ...entry })
        }
        setEditing(null)
      }

      const remove = (id) => {
        removeUserProvider(id)
        if (editing !== null && editing.id === id) setEditing(null)
      }

      const onImport = (event) => {
        const file = event.target.files && event.target.files[0]
        event.target.value = ''
        if (!file) return
        file.text().then((text) => {
          const parsed = parseProvidersPayload(text)
          if (parsed.error !== undefined) { setNotice(t('provider.importFailed')); return }
          const count = importProviders(parsed.providers, parsed.overrides)
          setNotice(t('provider.imported', { n: count }))
        }).catch(() => { setNotice(t('provider.importFailed')) })
      }

      const payload = () => providersPayload(current.customProviders, overrides)

      const openExport = (name, data) => {
        const json = JSON.stringify(data, null, 2)
        setExportState({ name, json })
        copyText(json, null, () => { setNotice(t('provider.copied')) })
      }

      if (editing !== null) {
        const set = (patch) => { setEditing({ ...editing, ...patch }) }
        const isOverride = editing.overrideId !== null
        return h(
          'div',
          { style: { display: 'grid', gap: '6px', padding: '6px 0' } },
          h('div', { style: { ...labelStyle, fontWeight: 500 } },
            isOverride ? t('provider.editBuiltin', { name: editing.name }) : editing.id === null ? t('provider.addTitle') : t('provider.editTitle')),
          isOverride
            ? h('div', { style: { ...faint, fontSize: '12px' } }, t('provider.editBuiltinHint'))
            : h(Field, { label: t('provider.name') },
              h('input', {
                type: 'text', style: { ...controlStyle, width: '190px' }, value: editing.name,
                placeholder: 'Acme', onChange: (event) => set({ name: event.target.value }),
              })),
          h(Field, { label: t('custom.label') },
            h('input', {
              type: 'text', style: { ...controlStyle, width: '190px' }, value: editing.windows,
              placeholder: '09:00-12:00, 14:00-18:00', onChange: (event) => set({ windows: event.target.value }),
            })),
          h('div', { style: { ...faint, fontSize: '12px', margin: '-2px 0 2px' } }, t('provider.editHint')),
          h(Field, { label: t('custom.zone') },
            h('select', {
              style: controlStyle, value: editing.zone,
              onChange: (event) => set({ zone: event.target.value }),
            },
            h('option', { value: 'utc' }, t('zone.utc')),
            h('option', { value: 'local' }, t('zone.local')))),
          h(Field, { label: t('provider.model') },
            h('input', {
              type: 'text', style: { ...controlStyle, width: '190px' }, value: editing.model,
              placeholder: 'deepseek-flash', onChange: (event) => set({ model: event.target.value }),
            })),
          h(Field, { label: t('provider.url') },
            h('input', {
              type: 'url', style: { ...controlStyle, width: '260px' }, value: editing.url,
              placeholder: 'https://example.com/pricing', onChange: (event) => set({ url: event.target.value }),
            })),
          h(Field, { label: t('provider.prices') },
            h('input', {
              type: 'number', step: '0.001', min: '0', style: { ...controlStyle, width: '74px' }, value: editing.input,
              placeholder: 'in', onChange: (event) => set({ input: event.target.value }),
            }),
            h('input', {
              type: 'number', step: '0.001', min: '0', style: { ...controlStyle, width: '74px' }, value: editing.cacheRead,
              placeholder: 'cache', onChange: (event) => set({ cacheRead: event.target.value }),
            }),
            h('input', {
              type: 'number', step: '0.001', min: '0', style: { ...controlStyle, width: '74px' }, value: editing.output,
              placeholder: 'out', onChange: (event) => set({ output: event.target.value }),
            })),
          h('div', { style: { display: 'flex', gap: '8px', justifyContent: 'flex-end' } },
            h('button', { type: 'button', style: controlStyle, onClick: () => setEditing(null) }, t('action.cancel')),
            h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: save }, t('action.save'))),
        )
      }

      const cell = {
        padding: '3px 8px', borderBottom: '0.5px solid var(--dsw-alias-border-l1)',
        textAlign: 'left', verticalAlign: 'middle', whiteSpace: 'nowrap',
      }
      const headCell = { ...cell, color: 'var(--dsw-alias-label-tertiary)', fontWeight: 500 }
      const iconButton = { ...controlStyle, cursor: 'pointer', padding: '1px 6px', marginRight: '2px' }
      const ellipsis = { maxWidth: '170px', overflow: 'hidden', textOverflow: 'ellipsis' }

      const builtinRows = [
        ...PROVIDERS.filter((id) => id !== 'custom').map((id) => {
          const entry = overrideOf(id)
          const effective = overrideWindows(entry)
          return {
            key: id,
            name: t(`provider.${id}`),
            windows: effective === '' ? presetWindows(id) : effective,
            zone: entry === null ? 'UTC' : t(`zone.${entry.zone}`),
            model: entry === null || entry.model === '' ? (id === 'deepseek' ? 'deepseek-flash / deepseek-v4-pro' : '—') : entry.model,
            price: entry !== null && entry.price !== null
              ? `${entry.price.input} / ${entry.price.output}`
              : id === 'deepseek' ? t('provider.livePrices') : '—',
            url: entry === null || entry.url === '' ? '—' : entry.url,
            provider: id,
            overrideId: id,
            overridden: entry !== null,
            userId: null,
            details: [entry === null ? 'UTC' : t(`zone.${entry.zone}`), id === 'deepseek' ? 'deepseek-flash / deepseek-v4-pro' : '', entry === null ? '' : entry.url].filter((part) => part !== '').join(' · '),
          }
        }),
        {
          key: 'custom',
          name: t('provider.custom'),
          windows: current.customWindows === '' ? '—' : current.customWindows,
          zone: t(`zone.${current.customZone}`),
          model: '—',
          price: '—',
          url: '—',
          provider: 'custom',
          overrideId: null,
          overridden: false,
          userId: null,
        },
      ]

      const userRows = current.customProviders.map((provider) => ({
        key: provider.id,
        userId: provider.id,
        name: provider.name,
        windows: provider.windows === '' ? '—' : provider.windows,
        zone: t(`zone.${provider.zone}`),
        model: provider.model === '' ? '—' : provider.model,
        price: provider.price === null ? '—' : `${provider.price.input} / ${provider.price.output}`,
        url: provider.url === undefined || provider.url === '' ? '—' : provider.url,
        provider: `user:${provider.id}`,
        overrideId: null,
        overridden: false,
        editable: true,
        details: [t(`zone.${provider.zone}`), provider.model, provider.url].filter((part) => part !== '' && part !== undefined).join(' · '),
      }))

      const cloneProvider = (row) => {
        const source = row.userId === null
          ? { name: row.name, windows: row.windows === '—' ? '' : row.windows, zone: 'utc', model: '', url: '', price: null }
          : current.customProviders.find((item) => item.id === row.userId)
        if (source === undefined) return
        const id = newProviderId()
        addUserProvider({
          id,
          name: `${source.name} 2`,
          windows: source.windows ?? '',
          zone: source.zone ?? 'utc',
          model: source.model ?? '',
          url: source.url ?? '',
          price: source.price ?? null,
        })
        setNotice(t('provider.cloned', { name: source.name }))
      }

      const renderTable = (rows) => h('div', { style: { overflowX: 'auto', maxWidth: '100%' } },
        h('table', { style: { width: '100%', borderCollapse: 'collapse', fontSize: '12px' } },
          h('thead', null, h('tr', null,
            h('th', { style: headCell }, t('provider.table.name')),
            h('th', { style: headCell }, t('provider.table.windows')),
            h('th', { style: headCell }, ''),
          )),
          h('tbody', null, ...rows.map((row) => {
            const active = current.provider === row.provider
            const index = row.userId === null ? -1 : current.customProviders.findIndex((item) => item.id === row.userId)
            return h('tr', { key: row.key },
              h('td', { style: { ...cell, color: 'var(--dsw-alias-label-primary)', maxWidth: '170px', overflow: 'hidden', textOverflow: 'ellipsis' }, title: row.details }, row.name),
              h('td', { style: cell, fontVariantNumeric: 'tabular-nums' }, row.windows),
              h('td', { style: { ...cell, whiteSpace: 'nowrap' } },
                h('button', {
                  type: 'button',
                  style: { ...iconButton, cursor: active ? 'default' : 'pointer', opacity: active ? 0.5 : 1 },
                  title: t('provider.use'), 'aria-label': t('provider.use'),
                  disabled: active,
                  onClick: () => { setSettings({ provider: row.provider }) },
                }, '▶'),
                h('button', {
                  type: 'button', style: iconButton, title: t('provider.clone'), 'aria-label': t('provider.clone'),
                  onClick: () => { cloneProvider(row) },
                }, '⧉'),
                row.editable === true ? h('button', {
                  type: 'button', style: iconButton, title: t('provider.moveUp'), 'aria-label': t('provider.moveUp'),
                  disabled: index <= 0, onClick: () => { moveUserProvider(row.userId, -1) },
                }, '↑') : null,
                row.editable === true ? h('button', {
                  type: 'button', style: iconButton, title: t('provider.moveDown'), 'aria-label': t('provider.moveDown'),
                  disabled: index < 0 || index === current.customProviders.length - 1,
                  onClick: () => { moveUserProvider(row.userId, 1) },
                }, '↓') : null,
                row.editable === true ? h('button', {
                  type: 'button', style: iconButton, title: t('action.edit'), 'aria-label': t('action.edit'),
                  onClick: () => startEditUser(current.customProviders.find((item) => item.id === row.userId)),
                }, '✎') : null,
                row.overrideId !== null ? h('button', {
                  type: 'button', style: iconButton, title: t('provider.edit'), 'aria-label': t('provider.edit'),
                  onClick: () => startEditOverride(row.overrideId, row.name),
                }, '✎') : null,
                row.overridden === true ? h('button', {
                  type: 'button', style: iconButton, title: t('provider.reset'), 'aria-label': t('provider.reset'),
                  onClick: () => { setProviderOverride(row.overrideId, null) },
                }, '↺') : null,
                row.editable === true ? h('button', {
                  type: 'button', style: iconButton, title: t('action.delete'), 'aria-label': t('action.delete'),
                  onClick: () => remove(row.userId),
                }, '✕') : null,
                row.editable === true ? h('button', {
                  type: 'button', style: iconButton, title: t('provider.exportOne'), 'aria-label': t('provider.exportOne'),
                  onClick: () => openExport(`peak-tariff-${row.name}.json`, providersPayload([current.customProviders.find((item) => item.id === row.userId)], {})),
                }, '⤓') : null,
              ),
            )
          })),
        ))

      return h(
        'div',
        { style: { display: 'grid', gap: '8px', padding: '2px 0' } },
        h('div', { style: { ...faint, fontSize: '12px' } }, t('providers.desc')),
        h('div', { style: { fontWeight: 500, color: 'var(--dsw-alias-label-primary)' } }, t('provider.builtinSection')),
        renderTable(builtinRows),
        h('div', { style: { fontWeight: 500, color: 'var(--dsw-alias-label-primary)', marginTop: '4px' } }, t('provider.mineSection')),
        current.customProviders.length === 0
          ? h('div', { style: { ...faint, fontSize: '12px' } }, t('provider.empty'))
          : renderTable(userRows),
        h('div', { style: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' } },
          h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: startAdd }, t('provider.add')),
          h('button', {
            type: 'button', style: { ...controlStyle, cursor: 'pointer' },
            onClick: () => { openExport('peak-tariff-providers.json', payload()) },
          }, t('provider.exportAll')),
          h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: () => { if (fileRef.current !== null) fileRef.current.click() } }, t('provider.import')),
          h('input', {
            ref: fileRef, type: 'file', accept: 'application/json,.json', style: { display: 'none' }, onChange: onImport,
          }),
        ),
        notice === '' ? null : h('div', { style: { ...faint, fontSize: '12px' } }, notice),
        exportState === null ? null : h('div', { style: { display: 'grid', gap: '4px', padding: '6px 0' } },
          h('div', { style: { ...faint, fontSize: '12px' } }, t('provider.exportHint')),
          h('textarea', {
            ref: exportRef, readOnly: true, value: exportState.json, 'aria-label': t('provider.exportTitle'),
            style: {
              width: '100%', height: '150px', boxSizing: 'border-box',
              fontFamily: 'monospace', fontSize: '12px', color: 'var(--dsw-alias-label-primary)',
              background: 'var(--dsw-alias-bg-layer-1)', border: '0.5px solid var(--dsw-alias-border-l2)',
              borderRadius: 'var(--dsw-radius-sm)', padding: '6px',
            },
          }),
          h('div', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
            h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: () => { copyText(exportState.json, exportRef, () => { setNotice(t('provider.copied')) }) } }, t('provider.copy')),
            h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: () => { downloadJson(exportState.name, JSON.parse(exportState.json)) } }, t('provider.download')),
            h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: () => { setExportState(null) } }, t('action.close')),
          )),
        state.rates === null ? h('div', { style: { ...faint, fontSize: '12px' } }, t('currency.waiting')) : null,
      )
    }

    /** Download JSON text as a file without touching the document body. */
    function downloadJson(name, data) {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = name
      link.click()
      setTimeout(() => { URL.revokeObjectURL(url) }, 1000)
    }

    /** Copy text through the clipboard API, falling back to selecting the field. */
    function copyText(text, fieldRef, done) {
      const fallback = () => {
        const field = fieldRef === undefined || fieldRef === null ? null : fieldRef.current
        if (field !== null) {
          field.focus()
          field.select()
          try { document.execCommand('copy') } catch { /* nothing else to try */ }
        }
        done()
      }
      if (navigator.clipboard === undefined) { fallback(); return }
      navigator.clipboard.writeText(text).then(done).catch(fallback)
    }

    /** Export payload for one provider or the whole list; ids stay per-browser. */
    function providersPayload(providers, overrides) {
      const payload = {
        version: 1,
        providers: (providers ?? []).map((provider) => ({
          name: provider.name,
          windows: provider.windows,
          zone: provider.zone,
          model: provider.model,
          url: provider.url,
          price: provider.price,
        })),
      }
      if (overrides !== undefined && overrides !== null && Object.keys(overrides).length > 0) {
        payload.overrides = overrides
      }
      return payload
    }

    /** The currencies the quick select offers: the user's picks, plus the active one. */
    function quickCurrencies(current) {
      const list = Array.isArray(current.currencies) && current.currencies.length > 0 ? [...current.currencies] : [...CURRENCIES]
      if (!list.includes(current.currency)) list.push(current.currency)
      return list
    }

    /** Modal shell: backdrop, Escape, focus-free dialog surface. */
    function Modal({ t, title, onClose, children, width = 'min(560px, 100%)' }) {
      return h(
        'div',
        {
          role: 'presentation',
          onClick: (event) => { if (event.target === event.currentTarget) onClose() },
          onKeyDown: (event) => { if (event.key === 'Escape') onClose() },
          style: {
            position: 'fixed', inset: 0, zIndex: 1200, display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '24px', background: 'var(--dsw-alias-bg-mask-2)',
          },
        },
        h(
          'div',
          {
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': title,
            style: {
              width, maxHeight: 'min(560px, calc(100vh - 48px))', overflowY: 'auto',
              padding: '16px', borderRadius: 'var(--dsw-radius-lg)', background: 'var(--dsw-alias-bg-layer-1)',
              boxShadow: 'var(--dsw-elevation-prominent)', color: 'var(--dsw-alias-label-secondary)',
              fontSize: '13px', lineHeight: '20px',
            },
          },
          h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' } },
            h('div', { style: { ...labelStyle, fontWeight: 500, fontSize: '14px' } }, title),
            h('button', { type: 'button', style: controlStyle, onClick: onClose, 'aria-label': t('action.close') }, '×')),
          children,
        ),
      )
    }

    /** Human name of a currency code, empty when the platform has none. */
    function currencyName(code) {
      try {
        const names = new Intl.DisplayNames([localeTag() ?? 'en'], { type: 'currency' })
        const name = names.of(code)
        return name === undefined || name === code ? '' : name
      } catch {
        return ''
      }
    }

    /** Table of every quoted currency with checkboxes for the quick select. */
    function CurrencyPicker({ t, onClose }) {
      const current = useSettings()
      const state = useLive()
      const [filter, setFilter] = React.useState('')
      const all = currencyList(state)
      const query = filter.trim().toUpperCase()
      const shown = query === '' ? all : all.filter((code) => code.includes(query))
      const selected = new Set(current.currencies)

      const toggle = (code) => {
        const next = new Set(selected)
        if (next.has(code)) {
          if (next.size === 1) return // keep at least one
          next.delete(code)
        } else {
          next.add(code)
        }
        const list = [...next]
        setSettings({ currencies: list, currency: next.has(current.currency) ? current.currency : list[0] })
      }

      /** Check the code if needed and make it the active one. */
      const choose = (code) => {
        const currencies = selected.has(code) ? current.currencies : [...current.currencies, code]
        setSettings({ currencies, currency: code })
      }

      return h(Modal, { t, title: t('currency.pick'), onClose, width: 'min(460px, 100%)' },
        h('div', { style: { ...faint, fontSize: '12px' } }, t('currency.desc')),
        h('div', { style: { ...faint, fontSize: '12px' } }, t('currency.selected', { n: selected.size })),
        h('input', {
          type: 'text', style: { ...controlStyle, width: '100%', boxSizing: 'border-box', margin: '6px 0' },
          value: filter, placeholder: t('currency.filter'), 'aria-label': t('currency.filter'),
          onChange: (event) => setFilter(event.target.value),
        }),
        h('div', {
          style: {
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(132px, 1fr))', gap: '2px 10px',
            maxHeight: '280px', overflowY: 'auto', paddingRight: '4px',
          },
        },
        ...shown.map((code) => {
          const active = current.currency === code
          const name = currencyName(code)
          return h('div', { key: code, style: { display: 'flex', alignItems: 'center', gap: '6px', padding: '1px 0' } },
            h('input', {
              type: 'checkbox', checked: selected.has(code), onChange: () => toggle(code), 'aria-label': code,
            }),
            h('span', {
              role: 'button', tabIndex: 0,
              title: t('currency.activate'),
              onClick: () => choose(code),
              onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(code) } },
              style: {
                cursor: 'pointer', display: 'inline-flex', alignItems: 'baseline', gap: '4px',
                minWidth: 0, color: active ? 'var(--dsw-alias-label-primary)' : 'var(--dsw-alias-label-secondary)',
                fontWeight: active ? 600 : 400,
              },
            },
            active ? '●' : '',
            code,
            name === '' ? null : h('span', { style: { ...faint, fontSize: '11px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, name)))
        })),
        shown.length === 0 ? h('div', { style: { ...faint, fontSize: '12px' } }, t('currency.empty')) : null,
        h('div', { style: { display: 'flex', justifyContent: 'flex-end', marginTop: '10px' } },
          h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: onClose }, t('currency.done'))),
      )
    }

    /** The detailed dialog opened from the settings row. */
    function DetailDialog({ t, onClose }) {
      const current = useSettings()
      const state = useLive()
      const [updateState, setUpdateState] = React.useState(null)
      const [updateBusy, setUpdateBusy] = React.useState(false)

      const checkUpdate = () => {
        setUpdateBusy(true)
        fetch('/peak-tariff/update', { headers: { accept: 'application/json' } })
          .then((response) => response.json())
          .then((body) => { setUpdateState(body) })
          .catch((error) => { setUpdateState({ error: String(error) }) })
          .finally(() => { setUpdateBusy(false) })
      }
      const applyUpdate = () => {
        setUpdateBusy(true)
        fetch('/peak-tariff/update?apply=1', { headers: { accept: 'application/json' } })
          .then((response) => response.json())
          .then((body) => { setUpdateState(body) })
          .catch(() => { setUpdateState({ application: 'reloaded' }) })
          .finally(() => { setUpdateBusy(false) })
      }

      const resolved = resolveSchedule(current, state, Date.now())
      const dialogHolidays = Array.isArray(state.holidays) ? state.holidays : []
      const phase = phaseOf(Date.now(), resolved.windows, Math.max(0, Number(current.warnMinutes) || 0), dialogHolidays)

      const refresh = (kind) => { void refreshLive(kind, targetUrl === null ? undefined : targetUrl) }
      const activeUser = typeof current.provider === 'string' && current.provider.startsWith('user:')
        ? findUserProvider(current, current.provider.slice('user:'.length))
        : undefined
      const targetUrl = activeUser !== undefined && typeof activeUser.url === 'string' && activeUser.url !== '' ? activeUser.url : null

      return h(
        'div',
        {
          role: 'presentation',
          onClick: (event) => { if (event.target === event.currentTarget) onClose() },
          onKeyDown: (event) => { if (event.key === 'Escape') onClose() },
          style: {
            position: 'fixed', inset: 0, zIndex: 1200, display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '24px', background: 'var(--dsw-alias-bg-mask-2)',
          },
        },
        h(
          'div',
          {
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': t('detail.title'),
            style: {
              width: 'min(560px, 100%)', maxHeight: 'min(560px, calc(100vh - 48px))', overflowY: 'auto',
              padding: '16px', borderRadius: 'var(--dsw-radius-lg)', background: 'var(--dsw-alias-bg-layer-1)',
              boxShadow: 'var(--dsw-elevation-prominent)', color: 'var(--dsw-alias-label-secondary)',
              fontSize: '13px', lineHeight: '20px',
            },
          },
          h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' } },
            h('div', { style: { ...labelStyle, fontWeight: 500, fontSize: '14px' } }, t('detail.title') + ' · v' + VERSION),
            h('button', { type: 'button', style: controlStyle, onClick: onClose, 'aria-label': t('action.close') }, '×')),
          h('div', { style: { ...faint, fontSize: '12px' } }, t('settings.preview', {
            state: t(`state.${phase}`),
            left: leftText(Math.max(0, nextTransition(Date.now(), resolved.windows, Math.max(0, Number(current.warnMinutes) || 0), dialogHolidays) - Date.now()), t),
          })),
          h('div', { style: { margin: '10px 0 6px', fontWeight: 500, color: 'var(--dsw-alias-label-primary)' } }, t('provider.section')),
          h(ProviderEditor, { t, current, state }),
          h('div', { style: { margin: '10px 0 6px', fontWeight: 500, color: 'var(--dsw-alias-label-primary)' } }, t('refresh.section')),
          h('div', { style: { ...faint, fontSize: '12px', marginBottom: '4px' } }, t('refresh.desc')),
          h('div', { style: { ...faint, fontSize: '12px', marginBottom: '4px' } }, targetUrl === null
            ? t('refresh.targetDeepSeek')
            : t('refresh.target', { url: targetUrl })),
          h('div', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
            h('button', { type: 'button', style: controlStyle, title: t('refresh.scheduleHint'), onClick: () => refresh('schedule') }, t('refresh.schedule')),
            h('button', { type: 'button', style: controlStyle, title: t('refresh.pricesHint'), onClick: () => refresh('prices') }, t('refresh.prices')),
            h('button', { type: 'button', style: controlStyle, title: t('refresh.ratesHint'), onClick: () => refresh('rates') }, t('refresh.rates')),
            h('button', { type: 'button', style: controlStyle, title: t('refresh.allHint'), onClick: () => refresh('all') }, t('refresh.all'))),
          h('div', { style: { ...faint, fontSize: '12px', marginTop: '4px' } },
            state.refreshing === null ? t('refresh.idle') : t('refresh.busy', { kind: t(`refresh.${state.refreshing}`) })),
          h('div', { style: { ...faint, fontSize: '12px' } }, t('source.official', { at: state.windowsCheckedAt > 0 ? clock(state.windowsCheckedAt) : '—' })),
          h('div', { style: { ...faint, fontSize: '12px' } }, state.prices === null
            ? t('prices.unavailable')
            : t('prices.checked', { at: Number(state.prices.checkedAt) > 0 ? clock(state.prices.checkedAt) : '—' })),
          h('div', { style: { ...faint, fontSize: '12px' } }, state.rates === null
            ? t('prices.noRates')
            : t('prices.ratesChecked', { source: state.ratesSource ?? '—', at: state.ratesCheckedAt > 0 ? clock(state.ratesCheckedAt) : '—' })),
          h('div', { style: { ...faint, fontSize: '12px' } }, state.holidaysSource === 'official'
            ? t('holidays.line', { n: state.holidays.length, at: state.holidaysCheckedAt > 0 ? clock(state.holidaysCheckedAt) : '—' })
            : t('holidays.builtin', { n: state.holidays.length })),
          h('div', { style: { margin: '10px 0 6px', fontWeight: 500, color: 'var(--dsw-alias-label-primary)' } }, t('update.section')),
          h('div', { style: { ...faint, fontSize: '12px' } }, t('update.current', { version: VERSION })),
          updateState === null
            ? h('button', {
              type: 'button', style: { ...controlStyle, cursor: 'pointer' }, disabled: updateBusy,
              onClick: checkUpdate,
            }, updateBusy ? t('update.checking') : t('update.check'))
            : h('div', { style: { display: 'grid', gap: '4px' } },
              updateState.error !== undefined && updateState.error !== null
                ? h('div', { style: { ...faint, fontSize: '12px' } }, t('update.error', { error: String(updateState.error) }))
                : h('div', { style: { ...faint, fontSize: '12px' } }, updateState.updateAvailable === true
                  ? t('update.available', { version: updateState.latest })
                  : t('update.none')),
              updateState.updateAvailable === true && (updateState.error === undefined || updateState.error === null)
                ? updateState.mode === null
                  ? h('div', { style: { ...faint, fontSize: '12px' } }, t('update.manual'))
                  : (updateState.application !== undefined && updateState.application !== null
                    ? h('div', { style: { ...faint, fontSize: '12px' } }, updateState.application === 'applied' || updateState.application === 'reloaded'
                      ? t('update.done')
                      : updateState.application === 'restart-required'
                        ? t('update.restart')
                        : t('update.failed', { reason: updateState.error ?? updateState.application }))
                    : h('button', {
                      type: 'button', style: { ...controlStyle, cursor: 'pointer' }, disabled: updateBusy,
                      onClick: applyUpdate,
                    }, updateBusy ? t('update.updating') : t('update.action', { version: updateState.latest })))
                : null,
            ),
        ),
      )
    }

    function SettingsRow({ t }) {
      const [now, setNow] = React.useState(() => Date.now())
      const [detailOpen, setDetailOpen] = React.useState(false)
      const [pickerOpen, setPickerOpen] = React.useState(false)
      const current = useSettings()
      const state = useLive()

      React.useEffect(() => {
        const timer = setInterval(() => { setNow(Date.now()) }, 30 * 1000)
        return () => { clearInterval(timer) }
      }, [])

      const warn = Math.max(0, Number(current.warnMinutes) || 0)
      const resolved = resolveSchedule(current, state, now)
      const rowHolidays = Array.isArray(state.holidays) ? state.holidays : []
      const phase = phaseOf(now, resolved.windows, warn, rowHolidays)
      const changeAt = nextTransition(now, resolved.windows, warn, rowHolidays)
      const preview = t('settings.preview', {
        state: t(`state.${phase}`),
        left: leftText(Math.max(0, changeAt - now), t),
      })

      const kind = resolved.kind
      let status
      if (kind === 'official') status = t('settings.statusChecked', { at: clock(resolved.checkedAt) })
      else if (kind === 'checking') status = t('settings.statusChecking')
      else if (kind === 'off') status = t('settings.statusOff')
      else if (kind === 'preset') status = t('settings.statusPreset')
      else if (kind === 'custom') status = t('settings.statusCustom')
      else if (kind === 'user') status = t('settings.statusUser')
      else if (kind === 'user-remote') status = t('settings.statusRemote', { at: clock(resolved.checkedAt) })
      else if (kind === 'custom-invalid' || kind === 'user-invalid') status = t('custom.invalid')
      else if (kind === 'user-missing') status = t('source.userMissing')
      else status = t('settings.statusFailed')

      const userProviders = current.customProviders
      const providerOptions = [
        ...PROVIDERS.map((id) => ({ value: id, label: t(`provider.${id}`) })),
        ...userProviders.map((provider) => ({ value: `user:${provider.id}`, label: provider.name })),
      ]

      return h(
        'div',
        {
          // The host separates its settings rows with this hairline; without it the
          // next host row reads as part of the plugin block.
          style: { padding: '10px 0', borderBottom: '0.5px solid var(--dsw-alias-border-l2)' },
          role: 'group',
          'aria-label': t('settings.title'),
        },
        h('div', { style: { display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' } },
          h('span', { style: { ...labelStyle, fontWeight: 500 } }, t('settings.title'))),
        h('div', { style: { ...faint, fontSize: '12px', marginBottom: '4px' } }, preview),
        h(Field, { label: t('provider.label') },
          h('select', {
            style: controlStyle, value: current.provider, 'aria-label': t('provider.label'),
            onChange: (event) => { setSettings({ provider: event.target.value }) },
          }, ...providerOptions.map((option) => h('option', { key: option.value, value: option.value }, option.label)))),
        current.provider === 'custom'
          ? h(Field, { label: t('custom.label') },
            h('input', {
              type: 'text', style: { ...controlStyle, width: '190px' }, value: current.customWindows,
              placeholder: '09:00-12:00, 14:00-18:00',
              onChange: (event) => { setSettings({ customWindows: event.target.value }) },
            }),
            h('select', {
              style: controlStyle, value: current.customZone, 'aria-label': t('custom.zone'),
              onChange: (event) => { setSettings({ customZone: event.target.value }) },
            },
            h('option', { value: 'utc' }, t('zone.utc')),
            h('option', { value: 'local' }, t('zone.local'))))
          : null,
        h(Field, { label: t('settings.warn') },
          h('select', {
            style: controlStyle, value: String(current.warnMinutes),
            'aria-label': `${t('settings.warn')}, ${t('settings.warnUnit')}`,
            onChange: (event) => { setSettings({ warnMinutes: Number(event.target.value) }) },
          }, ...LEAD_TIMES.map((value) => h('option', { key: value, value: String(value) }, value === 0 ? t('settings.warnOff') : String(value)))),
          h('span', { style: faint }, current.warnMinutes === 0 ? '' : t('settings.warnUnit'))),
        h(Field, { label: t('settings.countdown') },
          h('input', {
            type: 'checkbox', checked: current.labelCountdown === true, 'aria-label': t('settings.countdown'),
            onChange: (event) => { setSettings({ labelCountdown: event.target.checked }) },
          })),
        h(Field, { label: t('settings.currency') },
          h('select', {
            style: controlStyle, value: current.currency, 'aria-label': t('settings.currency'),
            onChange: (event) => { setSettings({ currency: event.target.value }) },
          }, ...quickCurrencies(current).map((code) => h('option', { key: code, value: code }, code))),
          h('button', {
            type: 'button', style: { ...controlStyle, cursor: 'pointer' },
            'aria-label': t('currency.pick'), title: t('currency.pick'), onClick: () => setPickerOpen(true),
          }, t('currency.choose'))),
        current.provider === 'deepseek'
          ? h(Field, { label: t('settings.official') },
            h('input', {
              type: 'checkbox', checked: current.checkOfficial === true, 'aria-label': t('settings.official'),
              onChange: (event) => { setSettings({ checkOfficial: event.target.checked }) },
            }))
          : null,
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' } },
          h('div', { style: { ...faint, fontSize: '12px' } }, status),
          h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: () => setDetailOpen(true) }, t('settings.more'))),
        detailOpen ? h(DetailDialog, { t, onClose: () => setDetailOpen(false) }) : null,
        pickerOpen ? h(CurrencyPicker, { t, onClose: () => setPickerOpen(false) }) : null,
      )
    }

    /** Hides a broken contribution instead of breaking the composer around it. */
    class PeakTariffBoundary extends React.Component {
      constructor(props) {
        super(props)
        this.state = { failed: false }
      }
      static getDerivedStateFromError() { return { failed: true } }
      componentDidCatch(error) { console.warn('[dsh-peak-tariff] contribution failed:', error) }
      render() { return this.state.failed ? null : this.props.children }
    }

    /** Slot entry for the composer badge: render errors leave the composer intact. */
    function PeakTariffBadgeSlot(props) {
      return h(PeakTariffBoundary, null, h(PeakTariffBadge, props))
    }

    /** Slot entry for the settings row: render errors leave the settings page intact. */
    function PeakTariffSettingsSlot(props) {
      return h(PeakTariffBoundary, null, h(SettingsRow, props))
    }

    /** Registration: the locale dictionaries, the Host poll, and the two slot contributions. */
    const inject = ['slots', 'locale']

    /** Keep one failed registration from taking the whole plugin (or the shell) down. */
    function report(label, error) {
      console.warn('[dsh-peak-tariff] ' + label + ': ' + (error instanceof Error ? error.message : String(error)))
    }

    function apply(ctx) {
      // Effects own every registration: a recomposition disposes them before the
      // next apply, and the locale service refuses a duplicate locale.
      try {
        ctx.effect(() => ctx.locale.register(NS, { en, zh, ru, ja }), 'peak-tariff: locales')
      } catch (error) { report('locales', error) }
      try {
        ctx.effect(() => {
          const timer = setInterval(() => { void refreshLive() }, POLL_INTERVAL)
          void refreshLive()
          return () => { clearInterval(timer) }
        }, 'peak-tariff: poll')
      } catch (error) { report('poll', error) }
      try {
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'peak-tariff',
          order: 20,
          locale: NS,
        }, PeakTariffBadgeSlot))
      } catch (error) { report('badge slot', error) }
      try {
        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: 'peak-tariff',
          order: 60,
          locale: NS,
        }, PeakTariffSettingsSlot))
      } catch (error) { report('settings slot', error) }
    }

    return { inject, apply }
  },
})
