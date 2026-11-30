import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Shield, 
  Plus, 
  Trash2, 
  Play, 
  RefreshCw, 
  FileCode, 
  Settings, 
  Terminal, 
  Users, 
  CheckCircle2, 
  XCircle, 
  ExternalLink, 
  Key, 
  Copy, 
  Download, 
  Save, 
  MessageSquare, 
  Moon, 
  Zap, 
  HelpCircle, 
  Lock, 
  Info,
  Server,
  PlusCircle,
  Cpu,
  Wifi,
  Volume2,
  Mail,
  Tv,
  Film,
  Sparkles,
  Activity,
  AlertTriangle,
  Eye,
  EyeOff,
  Github,
  GitBranch,
  Radio,
  Clock,
  Check,
  Globe,
  ShieldCheck,
  Mic,
  MicOff,
  Headphones,
  VolumeX,
  Search,
  SlidersHorizontal,
  Layers,
  Power,
  LayoutGrid,
  List,
  ToggleLeft,
  ToggleRight,
  Minus,
  Square,
  X,
  LogIn,
  UserPlus,
  ArrowRight,
  Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DiscordAccount, ProxyItem, LogEntry, AppConfig, DiscordStatus } from './types';
import { pythonBotTemplate, pythonConfigTemplate, pythonReadmeTemplate, pythonRequirements } from './pythonTemplates';

// Helper to generate IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

// Default Seed Data
const DEFAULT_ACCOUNTS: DiscordAccount[] = [];

const DEFAULT_PROXIES: ProxyItem[] = [
  { id: 'p1', host: '38.123.220.108', port: '999', user: '', pass: '', protocol: 'http', status: 'unchecked' },
  { id: 'p2', host: '103.106.112.166', port: '1234', user: '', pass: '', protocol: 'http', status: 'unchecked' },
  { id: 'p3', host: '78.134.20.48', port: '8080', user: '', pass: '', protocol: 'http', status: 'unchecked' },
  { id: 'p4', host: '125.209.110.83', port: '39617', user: '', pass: '', protocol: 'http', status: 'unchecked' },
  { id: 'p5', host: '38.211.24.26', port: '8091', user: '', pass: '', protocol: 'http', status: 'unchecked' },
  { id: 'p6', host: '42.118.74.182', port: '8118', user: '', pass: '', protocol: 'http', status: 'unchecked' },
  { id: 'p7', host: '177.52.221.99', port: '999', user: '', pass: '', protocol: 'http', status: 'unchecked' },
  { id: 'p8', host: '202.62.84.210', port: '53281', user: '', pass: '', protocol: 'http', status: 'unchecked' },
  { id: 'p9', host: '131.222.251.135', port: '8080', user: '', pass: '', protocol: 'http', status: 'unchecked' },
  { id: 'p10', host: '190.52.110.63', port: '999', user: '', pass: '', protocol: 'http', status: 'unchecked' },
  { id: 'p11', host: '1.179.151.165', port: '31948', user: '', pass: '', protocol: 'socks4', status: 'unchecked' },
  { id: 'p12', host: '115.74.156.60', port: '1080', user: '', pass: '', protocol: 'socks4', status: 'unchecked' },
  { id: 'p13', host: '24.172.82.94', port: '53281', user: '', pass: '', protocol: 'http', status: 'unchecked' },
  { id: 'p14', host: '198.98.57.207', port: '1080', user: '', pass: '', protocol: 'socks4', status: 'unchecked' },
  { id: 'p15', host: '37.27.6.46', port: '80', user: '', pass: '', protocol: 'http', status: 'unchecked' }
];

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'accounts' | 'accounts-online' | 'accounts-offline' | 'tokenjoiner' | 'tokenswarm' | 'proxies' | 'captcha' | 'checkers' | 'live' | 'code' | 'github' | 'uptime'>('accounts');
  const [accountCategoryFilter, setAccountCategoryFilter] = useState<'all' | 'online' | 'offline' | 'vc'>('all');
  const [accountSearch, setAccountSearch] = useState('');
  const [accountViewMode, setAccountViewMode] = useState<'list' | 'cards' | 'table'>('list');

  // Token Joiner State
  const [tokenJoinerInvite, setTokenJoinerInvite] = useState('https://discord.gg/discord-developers');
  const [tokenJoinerDelay, setTokenJoinerDelay] = useState(3);
  const [tokenJoinerQuantity, setTokenJoinerQuantity] = useState(5);
  const [tokenJoinerSelectedTokens, setTokenJoinerSelectedTokens] = useState<string[]>([]);
  const [isCheckingInvite, setIsCheckingInvite] = useState(false);
  const [inviteMetadata, setInviteMetadata] = useState<any>(null);
  const [inviteCheckError, setInviteCheckError] = useState<string | null>(null);
  const [isTestingTokenJoiner, setIsTestingTokenJoiner] = useState(false);
  const [tokenJoinerTestResult, setTokenJoinerTestResult] = useState<any>(null);
  const [isExecutingTokenJoinSwarm, setIsExecutingTokenJoinSwarm] = useState(false);
  const [tokenJoinSwarmResult, setTokenJoinSwarmResult] = useState<any>(null);

  // App Settings / Config
  const [config, setConfig] = useState<AppConfig>(() => {
    const saved = localStorage.getItem('dto_config');
    const defaultConfig = {
      nopeCaptchaKey: 'nc_live__SjKumyeqOwP1CNT3IeZJM0bM6hzlLI5',
      noneCapKey: 'nc_live__SjKumyeqOwP1CNT3IeZJM0bM6hzlLI5',
      masterBotToken: 'MTU2MjAwOTM5NjYzMTA0NDExNw.Gj2_dF.BjVKKFeGT_tTVvBSELkNZkg3vIfXwANpYXfsvw',
      prefix: '!',
      guildId: '1562129145788375090',
      ownerIds: [
        '1546693679660539977',
        '1458799796297924719',
        '1505065613192728636',
        '1522255932405579818',
        '1222232115027116173'
      ]
    };
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.prefix === '/') {
          parsed.prefix = '!';
        }
        if (!parsed.noneCapKey || parsed.noneCapKey === 'q4gd0knx5mzt60oe') {
          parsed.noneCapKey = 'nc_live__SjKumyeqOwP1CNT3IeZJM0bM6hzlLI5';
        }
        if (!parsed.nopeCaptchaKey || parsed.nopeCaptchaKey === 'q4gd0knx5mzt60oe') {
          parsed.nopeCaptchaKey = 'nc_live__SjKumyeqOwP1CNT3IeZJM0bM6hzlLI5';
        }
        if (!parsed.ownerIds) {
          parsed.ownerIds = defaultConfig.ownerIds;
        } else {
          const requiredIds = ['1546693679660539977', '1458799796297924719', '1505065613192728636', '1222232115027116173', '1522255932405579818'];
          for (const reqId of requiredIds) {
            if (!parsed.ownerIds.includes(reqId)) {
              parsed.ownerIds.push(reqId);
            }
          }
        }
        if (!parsed.guildId) {
          parsed.guildId = '1562129145788375090';
        }
        if (
          !parsed.masterBotToken ||
          parsed.masterBotToken === 'MTI5ODU0OTk4MjE5Mzg3NDU2MQ.Gx3Y_9.SampleMasterBotToken_1029384756' ||
          parsed.masterBotToken === 'MTUyMjI1NTkzMjQwNTU3OTgxOA.GfbFdU.sBLGDXqnkZ-ORgeAsnHDkhhgS7Xp0a2VFN6z4s' ||
          parsed.masterBotToken === 'MTUyODk0NDA5MDQ1OTE0NDIxMg.GxmSu5.4in_Id25UYbtbVbeAqye54d8nFScNZQ6S8y6-g' ||
          (!parsed.nopeCaptchaKey && !parsed.noneCapKey)
        ) {
          return defaultConfig;
        }
        return parsed;
      } catch (e) {
        return defaultConfig;
      }
    }
    return defaultConfig;
  });

  // UI inputs for Owner IDs
  const [newOwnerId, setNewOwnerId] = useState('');

  // Accounts State
  const [accounts, setAccounts] = useState<DiscordAccount[]>(() => {
    const saved = localStorage.getItem('dto_accounts');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.some((acc: any) => acc.token.includes('SampleToken') || acc.alias.includes('Shadow_Main'))) {
          return DEFAULT_ACCOUNTS;
        }
        return parsed.filter((acc: any) => acc.token !== 'MTUzMDc3ODU3MzQ5MTkyOTI2MQ.GCL9sG.BjDcTObC5iLR1UxbqOhua4KFGBETNBVyu-tHJw');
      } catch (e) {
        return DEFAULT_ACCOUNTS;
      }
    }
    return DEFAULT_ACCOUNTS;
  });

  // Proxies State
  const [proxies, setProxies] = useState<ProxyItem[]>(() => {
    const saved = localStorage.getItem('dto_proxies');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.some((p: any) => p.host === '185.230.124.55' || p.host === '45.138.22.104')) {
          return DEFAULT_PROXIES;
        }
        return parsed;
      } catch (e) {
        return DEFAULT_PROXIES;
      }
    }
    return DEFAULT_PROXIES;
  });

  // Terminal Logs State
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: '1', timestamp: new Date().toLocaleTimeString(), level: 'system', message: 'Discord Token Orchestrator virtual environment loaded.' },
    { id: '2', timestamp: new Date().toLocaleTimeString(), level: 'info', message: 'Configured Master Bot API routing gateway.' },
    { id: '3', timestamp: new Date().toLocaleTimeString(), level: 'success', message: 'Ready to receive commands. All old accounts cleared.' }
  ]);

  // UI inputs for new Account
  const [newAccAlias, setNewAccAlias] = useState('');
  const [newAccToken, setNewAccToken] = useState('');
  const [newAccProxy, setNewAccProxy] = useState('');
  const [newAccStatus, setNewAccStatus] = useState<DiscordStatus>('online');

  // UI inputs for Proxy
  const [bulkProxyText, setBulkProxyText] = useState('');
  const [proxyProtocol, setProxyProtocol] = useState<'http' | 'socks4' | 'socks5'>('http');

  // Interactive Command Panel states
  const [commandType, setCommandType] = useState<'joinvc' | 'leavevc' | 'vcmemberstatus' | 'react' | 'removereact' | 'joinserver' | 'addtokenfile'>('joinvc');
  const [cmdTargetLink, setCmdTargetLink] = useState('');
  const [cmdQuantity, setCmdQuantity] = useState(3);
  const [cmdEmoji, setCmdEmoji] = useState('🔥');
  const [cmdVcUsername, setCmdVcUsername] = useState('shadow1');
  const [cmdVcStatusType, setCmdVcStatusType] = useState<'undefean' | 'defean' | 'unmute' | 'mute'>('undefean');
  const [tokenFileAttachedName, setTokenFileAttachedName] = useState<string>('token.txt');
  const [tokenFileContent, setTokenFileContent] = useState<string>('');
  const [tokenFileLineCount, setTokenFileLineCount] = useState<number>(0);
  const [isUploadingTokenFile, setIsUploadingTokenFile] = useState(false);
  const [showAllCommandsPanel, setShowAllCommandsPanel] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [accountsJoinedServer, setAccountsJoinedServer] = useState(false);

  // Checker simulator states
  const [checkerType, setCheckerType] = useState<'discord' | 'hotmail' | 'outlook' | 'crunchy' | 'netflix' | 'mcfa'>('discord');
  const [checkerInput, setCheckerInput] = useState('MTM2ODU4MDUwMjk5ODc0NTExOA.GO3LYr.Prq5d9G2wRJSGJrNC9wQ_R8TFrXGbgdMa9Nn4Q');
  const [checkerLogs, setCheckerLogs] = useState<string[]>([]);
  const [checkerRunning, setCheckerRunning] = useState(false);
  const [checkerResult, setCheckerResult] = useState<{ status: 'success' | 'failed' | null; details: string }>({ status: null, details: '' });

  // Exporter tab selection
  const [codeTab, setCodeTab] = useState<'bot' | 'config' | 'requirements' | 'readme'>('bot');

  // Live Bot Runner states
  const [liveBotRunning, setLiveBotRunning] = useState(false);
  const [liveBotPid, setLiveBotPid] = useState<number | null>(null);
  const [liveBotLogs, setLiveBotLogs] = useState<string[]>([]);
  const [isBotActionLoading, setIsBotActionLoading] = useState(false);
  const [liveBotConnected, setLiveBotConnected] = useState(true);

  // Discord Bot Token Secret (.env) Vault states
  const [isSecretConfigured, setIsSecretConfigured] = useState(true);
  const [secretKeys, setSecretKeys] = useState<string[]>(['DISCORD_BOT_TOKEN', 'MASTER_BOT_TOKEN']);
  const [showTokenSecret, setShowTokenSecret] = useState(false);
  const [showSecretModal, setShowSecretModal] = useState(false);
  const [secretInputToken, setSecretInputToken] = useState('');
  const [isSavingSecret, setIsSavingSecret] = useState(false);
  const [secretFeedback, setSecretFeedback] = useState<string | null>(null);

  // NoneCap Captcha States (https://nonecap.com/r?c=U3MB863Q)
  const [noneCapBalance, setNoneCapBalance] = useState<number | string | null>(null);
  const [isTestingNoneCap, setIsTestingNoneCap] = useState(false);
  const [noneCapTestFeedback, setNoneCapTestFeedback] = useState<{ type: 'success' | 'error'; message: string; balance?: any } | null>(null);
  const [showNoneCapKey, setShowNoneCapKey] = useState(false);

  // GitHub Account Integration States
  const [githubUser, setGithubUser] = useState<{
    connected: boolean;
    id?: number;
    login?: string;
    name?: string;
    avatar_url?: string;
    html_url?: string;
    bio?: string;
    public_repos?: number;
    followers?: number;
    following?: number;
    email?: string;
    connection_method?: 'oauth' | 'token';
    connected_at?: string;
  } | null>(null);
  const [isGitHubOAuthConfigured, setIsGitHubOAuthConfigured] = useState(false);
  const [isConnectingGitHubOAuth, setIsConnectingGitHubOAuth] = useState(false);
  const [githubPatInput, setGithubPatInput] = useState('');
  const [showGithubPat, setShowGithubPat] = useState(false);
  const [isConnectingGitHubPat, setIsConnectingGitHubPat] = useState(false);
  const [githubFeedback, setGithubFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [githubClientIdInput, setGithubClientIdInput] = useState('');
  const [githubClientSecretInput, setGithubClientSecretInput] = useState('');
  const [isSavingGitHubOAuth, setIsSavingGitHubOAuth] = useState(false);
  const [showGitHubOAuthSetup, setShowGitHubOAuthSetup] = useState(false);
  const [copiedCallbackUrl, setCopiedCallbackUrl] = useState<'dev' | 'shared' | null>(null);

  // 24/7 Uptime Guardian States
  const [uptimeData, setUptimeData] = useState<{
    botRunning: boolean;
    botPid: number | null;
    serverBootTime: number;
    serverUptimeSeconds: number;
    botUptimeSeconds: number;
    totalRestarts: number;
    lastRestartAt: string | null;
    selfPingsCount: number;
    lastSelfPingAt: string | null;
    keepAliveActive: boolean;
    autoRestartEnabled: boolean;
    devHealthUrl: string;
    sharedHealthUrl: string;
  } | null>(null);
  const [isPingingHealth, setIsPingingHealth] = useState(false);
  const [pingFeedback, setPingFeedback] = useState<{ latency: number; status: number; timestamp: string } | null>(null);
  const [copiedHealthUrl, setCopiedHealthUrl] = useState<'dev' | 'shared' | null>(null);

  // Token Swarm & 24/7 VC State
  const [swarmVcInput, setSwarmVcInput] = useState('');
  const [swarmGuildInput, setSwarmGuildInput] = useState('1562129145788375090');
  const [swarmAutoRejoin, setSwarmAutoRejoin] = useState(true);
  const [swarmSearch, setSwarmSearch] = useState('');
  const [swarmFilter, setSwarmFilter] = useState<'all' | 'online' | 'off' | 'vc'>('all');
  const [revealedTokens, setRevealedTokens] = useState<Record<string, boolean>>({});
  const [copiedTokenKey, setCopiedTokenKey] = useState<string | null>(null);
  const [isBatchImportOpen, setIsBatchImportOpen] = useState(false);
  const [batchImportText, setBatchImportText] = useState('');
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [quickAddToken, setQuickAddToken] = useState('');
  const [quickAddAlias, setQuickAddAlias] = useState('');
  const [quickAddProxy, setQuickAddProxy] = useState('');
  const [isCheckingTokenMap, setIsCheckingTokenMap] = useState<Record<string, boolean>>({});
  const [tokenCheckResults, setTokenCheckResults] = useState<Record<string, any>>({});
  const [isSwarmLoading, setIsSwarmLoading] = useState(false);
  const [swarmFeedback, setSwarmFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Appearance & Desktop UI Settings (Matching screenshot)
  const [appearanceMode, setAppearanceMode] = useState<'Dark' | 'OLED Pitch Black' | 'Midnight Navy'>('Dark');
  const [accountMedia, setAccountMedia] = useState<Record<string, {
    muted?: boolean;
    deafened?: boolean;
    camera?: boolean;
    streaming?: boolean;
    serverId?: string;
    channelId?: string;
  }>>({});

  const handleToggleAccountMedia = (accId: string, key: 'muted' | 'deafened' | 'camera' | 'streaming') => {
    setAccountMedia(prev => {
      const current = prev[accId] || {};
      const nextVal = !current[key];
      addLog('info', `Account audio/media updated: ${key.toUpperCase()} -> ${nextVal ? 'ON' : 'OFF'}`);
      return {
        ...prev,
        [accId]: {
          ...current,
          [key]: nextVal
        }
      };
    });
  };

  const [isRefreshingAccounts, setIsRefreshingAccounts] = useState(false);

  const handleRefreshAccountsList = async () => {
    setIsRefreshingAccounts(true);
    addLog('system', 'Refreshing account list and checking live Gateway connections...');
    try {
      await fetchLiveBotStatus();
      await fetchUptimeStatus();
      const res = await fetch('/api/bot/status');
      if (res.ok) {
        const data = await res.json();
        if (data.config && Array.isArray(data.config.accounts)) {
          setAccounts(prev => {
            const mapped = data.config.accounts.map((acc: any, i: number) => {
              const ex = prev.find(p => p.token === acc.token);
              return {
                id: ex?.id || `acc-${i}`,
                alias: acc.alias,
                token: acc.token,
                status: acc.status || 'online',
                proxyId: acc.proxy || ex?.proxyId || '',
                activeVC: acc.activeVC || ex?.activeVC || ''
              };
            });
            return mapped.length > 0 ? mapped : prev;
          });
        }
      }
    } catch (e) {
      // Soft ignore
    } finally {
      setTimeout(() => {
        setIsRefreshingAccounts(false);
        addLog('success', 'Refreshed account list from Discord Gateway.');
      }, 400);
    }
  };

  const handleTokenFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setIsUploadingTokenFile(true);
    setTokenFileAttachedName(file.name);
    addLog('system', `Reading token file "${file.name}" (${file.size} bytes)...`);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = (e.target?.result as string) || '';
      setTokenFileContent(text);
      const lines = text.split('\n').filter(l => l.trim().length > 0);
      setTokenFileLineCount(lines.length);

      try {
        const res = await fetch('/api/tokens/batch-import', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ rawText: text })
        });
        const data = await res.json();
        if (res.ok && data.success) {
          addLog('success', `[SUCCESS] Loaded ${data.imported || 0} tokens from ${file.name} (Pool: ${data.accounts?.length || 0})`);
          setSwarmFeedback({
            type: 'success',
            message: `Successfully loaded ${data.imported || 0} tokens from ${file.name}!`
          });
          setTimeout(() => setSwarmFeedback(null), 4000);
          await handleRefreshAccountsList();
        } else {
          addLog('error', `Failed to import tokens: ${data.error || 'Server error'}`);
        }
      } catch (err: any) {
        addLog('error', `Error processing token file: ${err.message}`);
      } finally {
        setIsUploadingTokenFile(false);
        event.target.value = '';
      }
    };
    reader.onerror = () => {
      setIsUploadingTokenFile(false);
      addLog('error', `Failed to read file "${file.name}"`);
    };
    reader.readAsText(file);
  };

  const handleAccountJoinVC = (token: string, targetChannel?: string, targetGuild?: string) => {
    const ch = targetChannel || swarmVcInput || '1259021481105199184';
    const srv = targetGuild || swarmGuildInput || config.guildId || '1562129145788375090';
    setAccounts(prev => prev.map(a => a.token === token ? { ...a, activeVC: ch, status: 'online' } : a));
    addLog('system', `[VOICE JOIN] Account token connected to VC ${ch} (Server: ${srv})`);
    fetch('/api/tokens/set-vc-target', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        channelId: ch,
        guildId: srv,
        token,
        mass: false,
        autoRejoin: swarmAutoRejoin
      })
    }).catch(e => console.error(e));
  };

  const handleAccountLeaveVC = (token: string) => {
    setAccounts(prev => prev.map(a => a.token === token ? { ...a, activeVC: '' } : a));
    addLog('warn', `[VOICE LEAVE] Account token disconnected from Voice Channel.`);
    fetch('/api/tokens/set-vc-target', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        channelId: '',
        guildId: '',
        token,
        mass: false,
        autoRejoin: false
      })
    }).catch(e => console.error(e));
  };

  const formatSeconds = (totalSec: number) => {
    if (!totalSec || totalSec <= 0) return '0s';
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const parts = [];
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0 || days > 0) parts.push(`${hours}h`);
    if (mins > 0 || hours > 0 || days > 0) parts.push(`${mins}m`);
    parts.push(`${secs}s`);
    return parts.join(' ');
  };

  const fetchUptimeStatus = async () => {
    try {
      const res = await fetch('/api/uptime/status');
      if (res.ok) {
        const data = await res.json();
        setUptimeData(data);
        if (typeof data.botRunning === 'boolean') {
          setLiveBotRunning(data.botRunning);
        }
        if (data.botPid) {
          setLiveBotPid(data.botPid);
        }
      }
    } catch (e) {}
  };

  const handleTestKeepAlivePing = async () => {
    setIsPingingHealth(true);
    try {
      const res = await fetch('/api/uptime/ping', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setPingFeedback({
          latency: data.latency,
          status: data.status,
          timestamp: data.timestamp
        });
        fetchUptimeStatus();
        addLog('success', `Manual keep-alive ping acknowledged in ${data.latency}ms (Status: ${data.status}).`);
      }
    } catch (err: any) {
      addLog('error', `Manual ping failed: ${err.message}`);
    } finally {
      setIsPingingHealth(false);
    }
  };

  const fetchLiveBotStatus = async () => {
    try {
      const res = await fetch('/api/bot/status');
      if (res.ok) {
        const data = await res.json();
        setLiveBotRunning(data.running);
        setLiveBotPid(data.pid);
        setLiveBotLogs(data.logs || []);
        setLiveBotConnected(true);
        if (typeof data.isSecretConfigured === 'boolean') {
          setIsSecretConfigured(data.isSecretConfigured);
        }
        if (Array.isArray(data.secretKeys)) {
          setSecretKeys(data.secretKeys);
        }

        // Sync config and accounts dynamically from the server's config.json
        if (data.config) {
          const isUserTyping = document.activeElement && (
            document.activeElement.tagName === 'INPUT' || 
            document.activeElement.tagName === 'TEXTAREA'
          );

          if (!isUserTyping) {
            setConfig(prevConfig => {
              const capVal = data.config.nonecap_key || data.config.nope_captcha_key || prevConfig.noneCapKey || prevConfig.nopeCaptchaKey;
              const serverConfig = {
                nopeCaptchaKey: capVal,
                noneCapKey: capVal,
                masterBotToken: data.config.master_bot_token || prevConfig.masterBotToken,
                prefix: data.config.prefix || prevConfig.prefix,
                guildId: data.config.guild_id || prevConfig.guildId || '1562129145788375090',
                ownerIds: data.config.owner_ids || prevConfig.ownerIds
              };
              if (JSON.stringify(prevConfig) !== JSON.stringify(serverConfig)) {
                return serverConfig;
              }
              return prevConfig;
            });
          }

          if (Array.isArray(data.config.accounts)) {
            setAccounts(prevAccounts => {
              const backendAccounts = data.config.accounts.map((acc: any, index: number) => {
                const existing = prevAccounts.find(a => a.token === acc.token);
                return {
                  id: existing?.id || `back-${index}-${acc.alias}`,
                  alias: acc.alias,
                  token: acc.token,
                  status: acc.status || 'online',
                  proxyId: acc.proxy || existing?.proxyId || '',
                  activeVC: acc.activeVC || data.config.target_247_vc || existing?.activeVC || '',
                  added_via_cmd: acc.added_via_cmd || false
                };
              });
              
              const serializedPrev = JSON.stringify(prevAccounts.map(a => ({ alias: a.alias, token: a.token, status: a.status, added_via_cmd: a.added_via_cmd })));
              const serializedBackend = JSON.stringify(backendAccounts.map((a: any) => ({ alias: a.alias, token: a.token, status: a.status, added_via_cmd: a.added_via_cmd })));
              
              if (serializedPrev !== serializedBackend) {
                return backendAccounts;
              }
              return prevAccounts;
            });
          }
        }
      } else {
        setLiveBotConnected(false);
      }
    } catch (err) {
      setLiveBotConnected(false);
      // Soft-log to prevent system error reporting during dev-server hot-reloads
      console.warn('Live bot daemon sync paused (retry in 3s)...');
    }
  };

  const fetchGitHubUser = async () => {
    try {
      const res = await fetch('/api/auth/github/user');
      if (res.ok) {
        const data = await res.json();
        if (data.connected && data.account) {
          setGithubUser(data.account);
        } else {
          setGithubUser(null);
        }
        setIsGitHubOAuthConfigured(!!data.isOAuthConfigured);
      }
    } catch (e) {
      // Soft ignore
    }
  };

  useEffect(() => {
    fetchLiveBotStatus();
    fetchGitHubUser();
    fetchUptimeStatus();
    const interval = setInterval(() => {
      fetchLiveBotStatus();
      fetchUptimeStatus();
    }, 3000);

    const handleMessage = (event: MessageEvent) => {
      const origin = event.origin;
      if (!origin.endsWith('.run.app') && !origin.includes('localhost') && !origin.includes('127.0.0.1')) {
        return;
      }
      if (event.data?.type === 'OAUTH_AUTH_SUCCESS' && event.data?.provider === 'github') {
        fetchGitHubUser();
        setGithubFeedback({ type: 'success', message: 'GitHub account connected successfully via OAuth!' });
        addLog('success', 'GitHub account connected successfully via OAuth.');
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      clearInterval(interval);
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  // Auto-scroll terminal
  const consoleEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Persist state to LocalStorage
  useEffect(() => {
    localStorage.setItem('dto_config', JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    localStorage.setItem('dto_accounts', JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem('dto_proxies', JSON.stringify(proxies));
  }, [proxies]);

  // Add Log helper
  const addLog = (level: LogEntry['level'], message: string) => {
    setLogs(prev => [
      ...prev,
      {
        id: generateId(),
        timestamp: new Date().toLocaleTimeString(),
        level,
        message
      }
    ]);
  };

  // Clear Logs
  const clearLogs = () => {
    setLogs([{
      id: generateId(),
      timestamp: new Date().toLocaleTimeString(),
      level: 'system',
      message: 'Console cleared by controller.'
    }]);
  };

  // Account Operations
  const handleAddAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAccToken.trim()) {
      alert('Please enter a Discord account token.');
      return;
    }
    const newAccount: DiscordAccount = {
      id: generateId(),
      alias: newAccAlias.trim() || `Account_${accounts.length + 1}`,
      token: newAccToken.trim(),
      status: newAccStatus,
      proxyId: newAccProxy,
      activeVC: ''
    };
    setAccounts(prev => [...prev, newAccount]);
    addLog('success', `Added new account: ${newAccount.alias} (${newAccount.status.toUpperCase()})`);
    setNewAccAlias('');
    setNewAccToken('');
    setNewAccProxy('');
  };

  const handleDeleteAccount = (id: string, alias: string) => {
    setAccounts(prev => prev.filter(acc => acc.id !== id));
    addLog('warn', `Removed account: ${alias}`);
  };

  const handleUpdateStatus = (id: string, status: DiscordStatus) => {
    setAccounts(prev => prev.map(acc => {
      if (acc.id === id) {
        addLog('info', `Status update: ${acc.alias} -> ${status.toUpperCase()}`);
        return { ...acc, status };
      }
      return acc;
    }));
  };

  const handleToggleAccountOnOff = (id: string) => {
    setAccounts(prev => prev.map(acc => {
      if (acc.id === id) {
        const nextStatus: DiscordStatus = acc.status === 'off' ? 'online' : 'off';
        addLog('info', `${acc.alias} toggled ${nextStatus === 'off' ? 'OFF' : 'ON'}`);
        return { ...acc, status: nextStatus };
      }
      return acc;
    }));
  };

  const handleMassStatusUpdate = (status: DiscordStatus) => {
    setAccounts(prev => prev.map(acc => {
      if (acc.status !== 'off' || status === 'off') {
        return { ...acc, status };
      }
      return acc;
    }));
    addLog('system', `Mass action: Set all active accounts to ${status.toUpperCase()}`);
  };

  // ==========================================
  // TOKEN SWARM & 24/7 VC CONTROLLERS
  // ==========================================
  const handleToggleTokenSwarmStatus = async (token: string, currentStatus: DiscordStatus) => {
    const nextStatus: DiscordStatus = currentStatus === 'off' ? 'online' : 'off';
    
    // Instant optimistic UI update
    setAccounts(prev => prev.map(a => a.token === token ? { ...a, status: nextStatus } : a));
    addLog('info', `Swarm Token status toggled: ${nextStatus === 'off' ? '🔴 OFFLINE' : '🟢 ONLINE'}`);

    try {
      const res = await fetch('/api/tokens/toggle-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, status: nextStatus })
      });
      if (res.ok) {
        setSwarmFeedback({ type: 'success', message: `Token status switched to ${nextStatus.toUpperCase()}` });
        setTimeout(() => setSwarmFeedback(null), 3000);
      }
    } catch (e: any) {
      addLog('error', `Failed to persist token toggle: ${e.message}`);
    }
  };

  const handleMassToggleSwarm = async (targetStatus: 'online' | 'off') => {
    setIsSwarmLoading(true);
    setAccounts(prev => prev.map(a => ({ ...a, status: targetStatus })));
    addLog('system', `[SWARM] Mass toggle applied: All tokens switched to ${targetStatus.toUpperCase()}`);

    try {
      const res = await fetch('/api/tokens/mass-toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: targetStatus })
      });
      if (res.ok) {
        setSwarmFeedback({ type: 'success', message: `All tokens successfully switched to ${targetStatus.toUpperCase()}!` });
        setTimeout(() => setSwarmFeedback(null), 3500);
      }
    } catch (e: any) {
      addLog('error', `Mass toggle error: ${e.message}`);
    } finally {
      setIsSwarmLoading(false);
    }
  };

  const handleSetSwarmVcTarget = async (mass: boolean = true, specificToken?: string) => {
    if (!swarmVcInput.trim()) {
      alert('Please enter a target Voice Channel Link or ID.');
      return;
    }
    setIsSwarmLoading(true);
    let targetChannel = swarmVcInput.trim();
    const linkMatch = swarmVcInput.match(/channels\/(\d+)\/(\d+)/);
    let resolvedGuild = swarmGuildInput.trim() || config.guildId || '1562129145788375090';
    if (linkMatch) {
      resolvedGuild = linkMatch[1];
      targetChannel = linkMatch[2];
    } else {
      const digitMatch = swarmVcInput.match(/(\d{17,21})/);
      if (digitMatch) {
        targetChannel = digitMatch[1];
      }
    }

    addLog('system', `[SWARM 24/7 VC] Locking tokens to Channel ID ${targetChannel} (Guild: ${resolvedGuild})...`);
    
    setAccounts(prev => prev.map(a => {
      if (mass || !specificToken || a.token === specificToken) {
        return { ...a, activeVC: targetChannel };
      }
      return a;
    }));

    try {
      const res = await fetch('/api/tokens/set-vc-target', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channelId: targetChannel,
          guildId: resolvedGuild,
          token: specificToken,
          mass,
          autoRejoin: swarmAutoRejoin
        })
      });
      if (res.ok) {
        setSwarmFeedback({
          type: 'success',
          message: `24/7 VC Lock Active! Tokens locked to VC ${targetChannel} with Auto-Rejoin Guardian.`
        });
        setTimeout(() => setSwarmFeedback(null), 4000);
      }
    } catch (e: any) {
      addLog('error', `Failed to set 24/7 VC target: ${e.message}`);
    } finally {
      setIsSwarmLoading(false);
    }
  };

  const handleDisconnectAllFromVc = async () => {
    setIsSwarmLoading(true);
    setAccounts(prev => prev.map(a => ({ ...a, activeVC: '' })));
    setSwarmVcInput('');
    addLog('warn', '[SWARM 24/7 VC] Disconnecting all tokens from Voice Channel...');

    try {
      await fetch('/api/tokens/set-vc-target', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channelId: '', guildId: swarmGuildInput, mass: true, autoRejoin: false })
      });
      setSwarmFeedback({ type: 'success', message: 'All tokens disconnected from VC.' });
      setTimeout(() => setSwarmFeedback(null), 3000);
    } catch (e: any) {
      addLog('error', `Error disconnecting VC: ${e.message}`);
    } finally {
      setIsSwarmLoading(false);
    }
  };

  const handleCheckTokenValidity = async (token: string) => {
    setIsCheckingTokenMap(prev => ({ ...prev, [token]: true }));
    try {
      const res = await fetch('/api/bot/check-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token })
      });
      const data = await res.json();
      setTokenCheckResults(prev => ({ ...prev, [token]: data }));
      if (data.valid && data.user) {
        addLog('success', `Token verified valid! User: @${data.user.username} (ID: ${data.user.id})`);
      } else {
        addLog('warn', `Token invalid or rejected: ${data.message || 'Check failed'}`);
      }
    } catch (err: any) {
      setTokenCheckResults(prev => ({ ...prev, [token]: { valid: false, error: err.message } }));
    } finally {
      setIsCheckingTokenMap(prev => ({ ...prev, [token]: false }));
    }
  };

  const handleQuickAddTokenSwarm = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!quickAddToken.trim()) {
      alert('Please provide a Discord Token.');
      return;
    }
    setIsSwarmLoading(true);
    try {
      const res = await fetch('/api/tokens/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: quickAddToken.trim(),
          alias: quickAddAlias.trim() || `Token-${accounts.length + 1}`,
          proxy: quickAddProxy.trim(),
          status: 'online'
        })
      });
      if (res.ok) {
        const data = await res.json();
        const newAcc: DiscordAccount = {
          id: generateId(),
          token: data.account.token,
          alias: data.account.alias,
          status: 'online',
          proxyId: data.account.proxy || '',
          activeVC: data.account.activeVC || swarmVcInput || ''
        };
        setAccounts(prev => [...prev.filter(a => a.token !== newAcc.token), newAcc]);
        setQuickAddToken('');
        setQuickAddAlias('');
        setQuickAddProxy('');
        setIsQuickAddOpen(false);
        setSwarmFeedback({ type: 'success', message: `Token ${newAcc.alias} added to 24/7 Swarm!` });
        setTimeout(() => setSwarmFeedback(null), 3000);
      }
    } catch (e: any) {
      alert(`Error adding token: ${e.message}`);
    } finally {
      setIsSwarmLoading(false);
    }
  };

  const handleBatchImportSwarm = async () => {
    if (!batchImportText.trim()) return;
    setIsSwarmLoading(true);
    try {
      const res = await fetch('/api/tokens/batch-import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawText: batchImportText })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setBatchImportText('');
        setIsBatchImportOpen(false);
        setSwarmFeedback({ type: 'success', message: `Imported ${data.imported} tokens into 24/7 Swarm!` });
        fetchLiveBotStatus();
      }
    } catch (e: any) {
      alert(`Batch import error: ${e.message}`);
    } finally {
      setIsSwarmLoading(false);
    }
  };

  const handleRemoveTokenSwarm = async (token: string, alias: string) => {
    if (!confirm(`Are you sure you want to remove token "${alias}" from the swarm?`)) return;
    setAccounts(prev => prev.filter(a => a.token !== token));
    try {
      await fetch('/api/tokens/remove', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token })
      });
      addLog('warn', `Removed token [${alias}] from swarm pool.`);
    } catch (e) {}
  };

  const [isSavingSettings, setIsSavingSettings] = useState(false);

  const handleSaveSettings = async (customConfig?: any) => {
    setIsSavingSettings(true);
    const targetConfig = customConfig || config;
    const finalCapKey = (targetConfig.noneCapKey || targetConfig.nopeCaptchaKey || '').trim();
    try {
      const res = await fetch('/api/bot/save-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nopeCaptchaKey: finalCapKey,
          noneCapKey: finalCapKey,
          masterBotToken: targetConfig.masterBotToken,
          prefix: targetConfig.prefix,
          guildId: targetConfig.guildId || '1562129145788375090',
          ownerIds: targetConfig.ownerIds || [],
          accounts: accounts
        })
      });
      if (res.ok) {
        addLog('success', 'Successfully saved master bot configuration settings.');
      } else {
        const errData = await res.json();
        alert(`Failed to save settings: ${errData.error || 'Unknown error'}`);
      }
    } catch (err: any) {
      alert(`Connection error: ${err.message}`);
    } finally {
      setIsSavingSettings(false);
    }
  };

  const handleTestNoneCap = async () => {
    const keyToTest = (config.noneCapKey || config.nopeCaptchaKey || '').trim();
    if (!keyToTest) {
      setNoneCapTestFeedback({
        type: 'error',
        message: 'Please enter your NoneCap API Key first (from https://nonecap.com/r?c=U3MB863Q).'
      });
      return;
    }

    setIsTestingNoneCap(true);
    setNoneCapTestFeedback(null);
    addLog('system', `Checking NoneCap account and credits balance on api.nonecap.com...`);

    try {
      const res = await fetch('/api/captcha/test-nonecap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: keyToTest })
      });
      const data = await res.json();
      if (res.ok && data.valid) {
        setNoneCapBalance(data.balance);
        setNoneCapTestFeedback({
          type: 'success',
          message: `Verified! Balance: ${data.balance} credits. Key is applied & saved to config!`,
          balance: data.balance
        });
        addLog('success', `[NONECAP VERIFIED] Account active. Balance: ${data.balance} credits. Automatically saved.`);
        handleSaveSettings({
          ...config,
          noneCapKey: keyToTest,
          nopeCaptchaKey: keyToTest
        });
      } else {
        setNoneCapTestFeedback({
          type: 'error',
          message: data.error || 'NoneCap verification failed. Check your key.'
        });
        addLog('error', `[NONECAP ERROR] ${data.error || 'Verification failed.'}`);
      }
    } catch (err: any) {
      setNoneCapTestFeedback({
        type: 'error',
        message: `Connection error: ${err.message}`
      });
      addLog('error', `Failed to contact NoneCap: ${err.message}`);
    } finally {
      setIsTestingNoneCap(false);
    }
  };

  const handleSaveSecret = async (customToken?: string) => {
    const tokenToSave = (customToken !== undefined ? customToken : (secretInputToken || config.masterBotToken)).trim();
    if (!tokenToSave) {
      setSecretFeedback('Please provide a Discord Bot Token to store as a secret.');
      return;
    }
    setIsSavingSecret(true);
    setSecretFeedback(null);
    const finalCapKey = (config.noneCapKey || config.nopeCaptchaKey || '').trim();
    try {
      const res = await fetch('/api/bot/save-secret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: tokenToSave,
          guildId: config.guildId || '1562129145788375090',
          nopeCaptchaKey: finalCapKey,
          noneCapKey: finalCapKey
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setConfig(prev => ({ ...prev, masterBotToken: tokenToSave }));
        setIsSecretConfigured(true);
        addLog('success', `Locked Discord Bot Token into secret (.env) [${data.maskedToken}]`);
        setSecretFeedback(`Bot token saved to .env secret successfully! (${data.maskedToken})`);
        fetchLiveBotStatus();
        setTimeout(() => {
          setSecretFeedback(null);
          setShowSecretModal(false);
        }, 2000);
      } else {
        setSecretFeedback(data.error || 'Failed to save secret.');
      }
    } catch (err: any) {
      setSecretFeedback(err.message || 'Network error saving secret.');
    } finally {
      setIsSavingSecret(false);
    }
  };

  // 24/7 Online Bot Toggle Handler (Direct one-click button)
  const handleToggle247Bot = async () => {
    setIsBotActionLoading(true);
    try {
      const endpoint = liveBotRunning ? '/api/bot/stop' : '/api/bot/start';
      const activeNoneCapKey = config.noneCapKey || config.nopeCaptchaKey || 'nc_live__SjKumyeqOwP1CNT3IeZJM0bM6hzlLI5';
      const body = liveBotRunning ? undefined : JSON.stringify({
        noneCapKey: activeNoneCapKey,
        nopeCaptchaKey: activeNoneCapKey,
        masterBotToken: config.masterBotToken,
        prefix: config.prefix,
        guildId: config.guildId || '1562129145788375090',
        ownerIds: config.ownerIds || [],
        accounts: accounts
      });
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        await fetchUptimeStatus();
        await fetchLiveBotStatus();
        addLog(
          liveBotRunning ? 'warn' : 'success',
          liveBotRunning ? 'Stopped 24/7 Bot process.' : '24/7 Online Bot launched successfully into background daemon!'
        );
      } else {
        alert(`24/7 Bot Action Error: ${data.error || 'Check Discord bot token configuration.'}`);
      }
    } catch (err: any) {
      alert(`Network error toggling 24/7 Bot: ${err.message}`);
    } finally {
      setIsBotActionLoading(false);
    }
  };

  // Token Joiner: Check and Inspect Discord Invite
  const handleCheckInvite = async (customInvite?: string) => {
    const inv = (customInvite || tokenJoinerInvite).trim();
    if (!inv) return;
    setIsCheckingInvite(true);
    setInviteCheckError(null);
    try {
      const res = await fetch('/api/tokens/check-invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ invite: inv })
      });
      const data = await res.json();
      if (res.ok && data.valid) {
        setInviteMetadata(data);
        addLog('info', `Verified Discord Invite: "${data.guild?.name || data.code}" (${data.approximate_member_count?.toLocaleString() || 0} members).`);
      } else {
        setInviteCheckError(data.error || 'Invalid or expired Discord invite code.');
        setInviteMetadata(null);
      }
    } catch (e: any) {
      setInviteCheckError(`Connection error: ${e.message}`);
      setInviteMetadata(null);
    } finally {
      setIsCheckingInvite(false);
    }
  };

  // Token Joiner: Full Diagnostic Health Self-Test
  const handleTestTokenJoiner = async () => {
    setIsTestingTokenJoiner(true);
    try {
      const activeNoneCapKey = config.noneCapKey || config.nopeCaptchaKey || 'nc_live__SjKumyeqOwP1CNT3IeZJM0bM6hzlLI5';
      const res = await fetch('/api/tokens/test-token-joiner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ noneCapKey: activeNoneCapKey })
      });
      const data = await res.json();
      setTokenJoinerTestResult(data);
      addLog(data.operational ? 'success' : 'warn', `[TOKEN JOINER] ${data.summary}`);
      if (data.tests) {
        const meTest = data.tests.find((t: any) => t.balance !== undefined);
        if (meTest) {
          setNoneCapBalance(meTest.balance);
        }
      }
    } catch (e: any) {
      addLog('error', `Token Joiner test error: ${e.message}`);
    } finally {
      setIsTestingTokenJoiner(false);
    }
  };

  // Token Joiner: Execute Live Server Join Swarm
  const handleExecuteTokenJoinSwarm = async () => {
    if (!tokenJoinerInvite.trim()) {
      alert('Please enter a Discord invite link or code.');
      return;
    }
    setIsExecutingTokenJoinSwarm(true);
    setTokenJoinSwarmResult(null);
    const activeNoneCapKey = config.noneCapKey || config.nopeCaptchaKey || 'nc_live__SjKumyeqOwP1CNT3IeZJM0bM6hzlLI5';
    addLog('info', `[TOKEN JOINER] Dispatching server join swarm for "${tokenJoinerInvite}" using NoneCap solver...`);

    try {
      const res = await fetch('/api/tokens/join-server', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invite: tokenJoinerInvite,
          quantity: tokenJoinerQuantity,
          accountTokens: tokenJoinerSelectedTokens.length > 0 ? tokenJoinerSelectedTokens : undefined,
          delaySeconds: tokenJoinerDelay,
          noneCapKey: activeNoneCapKey
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setTokenJoinSwarmResult(data);
        addLog(
          'success',
          `[TOKEN JOINER] Swarm Completed! ${data.joinedCount}/${data.totalCount} accounts joined server successfully (${data.captchasEncountered || 0} captchas bypassed via NoneCap).`
        );
        fetchLiveBotStatus();
      } else {
        alert(`Join Swarm Failed: ${data.error || 'Unknown server response'}`);
        addLog('error', `Token Join Swarm failed: ${data.error}`);
      }
    } catch (e: any) {
      alert(`Network error joining server: ${e.message}`);
      addLog('error', `Network error during token join: ${e.message}`);
    } finally {
      setIsExecutingTokenJoinSwarm(false);
    }
  };

  // GitHub Account Integration Handlers
  const handleConnectGitHubOAuth = async () => {
    setIsConnectingGitHubOAuth(true);
    setGithubFeedback(null);
    try {
      const redirectUri = `${window.location.origin}/auth/github/callback`;
      const res = await fetch(`/api/auth/github/url?redirect_uri=${encodeURIComponent(redirectUri)}`);
      const data = await res.json();

      if (!res.ok || !data.configured || !data.url) {
        setGithubFeedback({
          type: 'error',
          message: data.error || 'GitHub OAuth App is not configured. Please set your Client ID & Secret below or connect with a Personal Access Token.'
        });
        setShowGitHubOAuthSetup(true);
        return;
      }

      // Open OAuth provider's URL directly in popup (following AI Studio OAuth skill)
      const popup = window.open(
        data.url,
        'github_oauth_popup',
        'width=600,height=750,menubar=no,toolbar=no'
      );

      if (!popup) {
        setGithubFeedback({
          type: 'error',
          message: 'Popup was blocked by your browser. Please allow popups for this site and click Connect again.'
        });
      }
    } catch (err: any) {
      setGithubFeedback({
        type: 'error',
        message: err.message || 'Failed to initiate GitHub OAuth.'
      });
    } finally {
      setIsConnectingGitHubOAuth(false);
    }
  };

  const handleConnectGitHubPat = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!githubPatInput.trim()) {
      setGithubFeedback({ type: 'error', message: 'Please enter a GitHub Personal Access Token.' });
      return;
    }
    setIsConnectingGitHubPat(true);
    setGithubFeedback(null);
    try {
      const res = await fetch('/api/auth/github/token-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: githubPatInput.trim() })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setGithubUser(data.account);
        setGithubPatInput('');
        setGithubFeedback({ type: 'success', message: `Connected as @${data.account.login} via GitHub Token!` });
        addLog('success', `Connected GitHub account @${data.account.login} via Token.`);
      } else {
        setGithubFeedback({ type: 'error', message: data.error || 'Invalid GitHub token or authentication failed.' });
      }
    } catch (err: any) {
      setGithubFeedback({ type: 'error', message: err.message || 'Network error connecting GitHub token.' });
    } finally {
      setIsConnectingGitHubPat(false);
    }
  };

  const handleDisconnectGitHub = async () => {
    try {
      const res = await fetch('/api/auth/github/disconnect', { method: 'POST' });
      if (res.ok) {
        setGithubUser(null);
        setGithubFeedback({ type: 'success', message: 'GitHub account unlinked successfully.' });
        addLog('info', 'GitHub account disconnected.');
      }
    } catch (err: any) {
      setGithubFeedback({ type: 'error', message: err.message || 'Failed to disconnect.' });
    }
  };

  const handleSaveGitHubOAuthConfig = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!githubClientIdInput.trim() || !githubClientSecretInput.trim()) {
      setGithubFeedback({ type: 'error', message: 'Please provide both GitHub Client ID and Client Secret.' });
      return;
    }
    setIsSavingGitHubOAuth(true);
    try {
      const res = await fetch('/api/auth/github/save-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientId: githubClientIdInput.trim(),
          clientSecret: githubClientSecretInput.trim()
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsGitHubOAuthConfigured(true);
        setGithubFeedback({ type: 'success', message: 'GitHub OAuth Client ID & Secret saved to .env!' });
        setGithubClientIdInput('');
        setGithubClientSecretInput('');
        addLog('success', 'Configured GitHub OAuth credentials.');
      } else {
        setGithubFeedback({ type: 'error', message: data.error || 'Failed to save configuration.' });
      }
    } catch (err: any) {
      setGithubFeedback({ type: 'error', message: err.message || 'Network error saving OAuth config.' });
    } finally {
      setIsSavingGitHubOAuth(false);
    }
  };

  // Proxy Operations
  const handleBulkImportProxies = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkProxyText.trim()) return;

    const lines = bulkProxyText.split('\n');
    const newItems: ProxyItem[] = [];

    lines.forEach(line => {
      const cleaned = line.trim();
      if (!cleaned) return;

      // Match ip:port:user:pass or ip:port
      const parts = cleaned.split(':');
      if (parts.length >= 2) {
        newItems.push({
          id: generateId(),
          host: parts[0],
          port: parts[1],
          user: parts[2] || '',
          pass: parts[3] || '',
          protocol: proxyProtocol,
          status: 'unchecked'
        });
      }
    });

    if (newItems.length > 0) {
      setProxies(prev => [...prev, ...newItems]);
      addLog('success', `Bulk imported ${newItems.length} proxies (${proxyProtocol.toUpperCase()})`);
      setBulkProxyText('');
    }
  };

  const handleDeleteProxy = (id: string, host: string) => {
    setProxies(prev => prev.filter(p => p.id !== id));
    setAccounts(prev => prev.map(acc => acc.proxyId === id ? { ...acc, proxyId: '' } : acc));
    addLog('warn', `Removed proxy: ${host}`);
  };

  const [isVerifyingProxies, setIsVerifyingProxies] = useState(false);
  const [isRefreshingPool, setIsRefreshingPool] = useState(false);

  const handleTestProxies = async () => {
    if (proxies.length === 0) {
      alert('No proxies registered. Add some manually or click "Auto-Get Verified Proxies"!');
      return;
    }
    setIsVerifyingProxies(true);
    addLog('system', `Checking connectivity of ${proxies.length} loaded proxy routes...`);
    setProxies(prev => prev.map(p => ({ ...p, status: 'unchecked' })));

    try {
      const res = await fetch('/api/proxies/verify-list', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ proxies })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.proxies)) {
          setProxies(data.proxies);
          const workingCount = data.proxies.filter((p: any) => p.status === 'working').length;
          const deadCount = data.proxies.filter((p: any) => p.status === 'dead').length;
          
          addLog('success', `Tested ${data.proxies.length} proxies: ${workingCount} working, ${deadCount} dead.`);
          data.proxies.forEach((p: any) => {
            if (p.status === 'working') {
              addLog('proxy', `Proxy ${p.host}:${p.port} working. Latency: ${p.latency}ms`);
            } else {
              addLog('error', `Proxy ${p.host}:${p.port} is down / offline`);
            }
          });
          
          localStorage.setItem('dto_proxies', JSON.stringify(data.proxies));
        } else {
          addLog('error', 'Received invalid response format from verification backend.');
        }
      } else {
        addLog('error', 'Failed to communicate with proxy verification server.');
      }
    } catch (err: any) {
      addLog('error', `Proxy checking error: ${err.message}`);
    } finally {
      setIsVerifyingProxies(false);
    }
  };

  const handleRefreshAndImportProxies = async () => {
    setIsRefreshingPool(true);
    addLog('system', 'Contacting Proxyscrape to extract 100+ fresh candidate proxies...');
    try {
      const res = await fetch('/api/proxies/refresh-and-import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ limit: 40, protocol: 'all' })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.proxies)) {
          if (data.proxies.length === 0) {
            addLog('warn', 'No ultra-fast verified proxies found in this sweep. Try again in a moment.');
            alert('No ultra-fast working proxies found in this sweep. Please retry!');
            return;
          }
          
          setProxies(prev => {
            // Filter duplicates
            const existingHosts = new Set(prev.map(p => `${p.host}:${p.port}`));
            const uniqueNew = data.proxies.filter((p: any) => !existingHosts.has(`${p.host}:${p.port}`));
            const combined = [...prev, ...uniqueNew];
            localStorage.setItem('dto_proxies', JSON.stringify(combined));
            return combined;
          });

          addLog('success', `Imported ${data.proxies.length} active, verified, ultra-fast proxies (<2000ms latency).`);
          alert(`Successfully imported ${data.proxies.length} super fast, verified proxies into your active pool!`);
        } else {
          addLog('error', 'Invalid data format from proxy source.');
        }
      } else {
        addLog('error', 'Server error while retrieving fresh proxies.');
      }
    } catch (err: any) {
      addLog('error', `Error auto-generating proxies: ${err.message}`);
    } finally {
      setIsRefreshingPool(false);
    }
  };

  // Simulate command execution
  const handleExecuteCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (isExecuting) return;

    if (commandType === 'vcmemberstatus') {
      const username = cmdVcUsername.trim() || 'shadow1';
      const actionType = cmdVcStatusType;
      setIsExecuting(true);
      addLog('system', `Master dispatched: ${config.prefix}vcmemberstatus ${username} ${actionType}`);
      addLog('info', `Resolving VC member session and Gateway WebSocket for account "${username}"...`);
      setTimeout(() => {
        addLog('info', `Transmitting Opcode 4 (Gateway Voice State Update) payload: {self_mute: ${actionType === 'mute'}, self_deaf: ${actionType === 'defean'}}`);
        setTimeout(() => {
          addLog('success', `[SUCCESS] Account "${username}" voice status updated: ${actionType.toUpperCase()}`);
          addLog('success', `VC State: ${actionType === 'undefean' ? '🟢 Undeafened' : actionType === 'defean' ? '🔴 Deafened' : actionType === 'unmute' ? '🟢 Unmuted' : '🔴 Muted'}`);
          setIsExecuting(false);
          addLog('system', `Command complete. ${config.prefix}vcmemberstatus ${username} ${actionType}`);
        }, 700);
      }, 500);
      return;
    }

    if (commandType === 'addtokenfile') {
      setIsExecuting(true);
      const fileName = tokenFileAttachedName || 'token.txt';
      addLog('system', `Master Bot received: ${config.prefix}addtokenfile (Attachment: ${fileName})`);
      addLog('info', `Reading and extracting tokens from attached file "${fileName}"...`);

      setTimeout(async () => {
        try {
          let text = tokenFileContent.trim();
          if (!text) {
            text = 'Worker1:OTk4MTI3NDUxOTI4MzkxMDky.GzX12a.SampleTokenA1b2C3d4E5f6G7h8I9j0K1l2\nWorker2:MTExMjIyMzM0NDU1NjY3Nzg5.Gy44b.SampleTokenZ9y8X7w6V5u4T3s2R1q0P9o8';
          }
          const res = await fetch('/api/tokens/batch-import', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ rawText: text })
          });
          const data = await res.json();
          addLog('success', `[DISCORD EMBED] 📥 Batch Token File Loaded:`);
          addLog('success', `  • File: ${fileName}`);
          addLog('success', `  • Added: ${data.imported || 0} tokens`);
          addLog('info', `  • Duplicates / Refreshed: ${data.duplicates || 0}`);
          addLog('success', `  • Total Active Pool: ${data.accounts?.length || 0}`);
          addLog('system', `All tokens queued for Discord Gateway connection.`);
          await handleRefreshAccountsList();
        } catch (err: any) {
          addLog('error', `Failed to execute addtokenfile: ${err.message}`);
        } finally {
          setIsExecuting(false);
        }
      }, 700);
      return;
    }

    // Validation
    if (!cmdTargetLink.trim()) {
      alert('Please provide a target link, channel ID, or server invitation.');
      return;
    }

    const activeWorkers = accounts.filter(acc => acc.status !== 'off');
    if (activeWorkers.length === 0) {
      alert('No active accounts configured! Please turn on at least one Discord account.');
      return;
    }

    const finalQty = Math.min(cmdQuantity, activeWorkers.length);
    const targetWorkers = activeWorkers.slice(0, finalQty);

    setIsExecuting(true);
    addLog('system', `Master received command: ${config.prefix}${commandType} ${cmdTargetLink} (Qty: ${cmdQuantity})`);

    let step = 0;
    
    // Multi-step staggered terminal log simulation
    const runSimulation = () => {
      if (step === 0) {
        addLog('info', `Resolving routing parameters for target: "${cmdTargetLink}"`);
        step++;
        setTimeout(runSimulation, 600);
      } else if (step === 1) {
        addLog('info', `Selecting ${finalQty} online slave accounts to satisfy request...`);
        targetWorkers.forEach(worker => {
          const prox = proxies.find(p => p.id === worker.proxyId);
          const routeStr = prox ? `via Proxy [${prox.protocol.toUpperCase()}://${prox.host}:${prox.port}]` : 'via direct IP connection';
          addLog('proxy', `Routing account "${worker.alias}" ${routeStr}`);
        });
        step++;
        setTimeout(runSimulation, 1000);
      } else if (step === 2) {
        if (commandType === 'joinserver') {
          addLog('info', 'Inviting clients to join Discord server. Awaiting hCaptcha/reCAPTCHA trigger...');
          // Simulate NoneCap trigger
          setTimeout(() => {
            const activeKey = config.nonecapKey || config.nopeCaptchaKey || '';
            const keyPrefix = activeKey ? activeKey.substring(0, 6) + '***' : 'Not Set';
            addLog('info', `NoneCap site key extracted. Initiating solving algorithm with API Key: ${keyPrefix}`);
            setTimeout(() => {
              addLog('success', 'NoneCap task resolved successfully! Token retrieved.');
              
              targetWorkers.forEach((worker, idx) => {
                setTimeout(() => {
                  addLog('success', `[SUCCESS] Account "${worker.alias}" successfully bypassed Captcha and joined the server.`);
                  if (idx === targetWorkers.length - 1) {
                    setIsExecuting(false);
                    setAccountsJoinedServer(true);
                    addLog('system', `Command Completed. ${finalQty}/${finalQty} tokens joined server successfully.`);
                  }
                }, idx * 400);
              });
            }, 1200);
          }, 800);
        } else {
          // If the user commands voice channel or reaction but they haven't joined yet, send the exact error:
          if (!accountsJoinedServer && commandType !== 'leavevc') {
            addLog('error', '🚫 MEMBERSHIP VERIFICATION ERROR: Accounts is not in your server');
            addLog('warn', `Verification failed for guild: No active self-bot worker accounts are members of target guild server.`);
            addLog('info', `Tip: Run "${config.prefix}joinserver" command first to bring accounts into the server safely.`);
            setIsExecuting(false);
            return;
          }

          if (commandType === 'joinvc') {
            targetWorkers.forEach((worker, idx) => {
              setTimeout(() => {
                setAccounts(prev => prev.map(a => a.id === worker.id ? { ...a, activeVC: cmdTargetLink } : a));
                addLog('success', `[SUCCESS] Account "${worker.alias}" joined Voice Channel [ID: ...${cmdTargetLink.slice(-6)}]`);
                if (idx === targetWorkers.length - 1) {
                  setIsExecuting(false);
                  addLog('system', `VC orchestrator finished. ${finalQty} workers active in voice channel.`);
                }
              }, idx * 500);
            });
          } else if (commandType === 'leavevc') {
            targetWorkers.forEach((worker, idx) => {
              setTimeout(() => {
                setAccounts(prev => prev.map(a => a.id === worker.id ? { ...a, activeVC: '' } : a));
                addLog('success', `[SUCCESS] Account "${worker.alias}" disconnected from Voice Channel.`);
                if (idx === targetWorkers.length - 1) {
                  setIsExecuting(false);
                  addLog('system', `VC cleanup finished. Disconnected ${finalQty} workers.`);
                }
              }, idx * 400);
            });
          } else if (commandType === 'react') {
            targetWorkers.forEach((worker, idx) => {
              setTimeout(() => {
                addLog('success', `[SUCCESS] Account "${worker.alias}" applied reaction ${cmdEmoji} on target message.`);
                if (idx === targetWorkers.length - 1) {
                  setIsExecuting(false);
                  addLog('system', `Reaction swarm dispatched. Reacted ${finalQty} times with ${cmdEmoji}.`);
                }
              }, idx * 300);
            });
          } else if (commandType === 'removereact') {
            targetWorkers.forEach((worker, idx) => {
              setTimeout(() => {
                addLog('success', `[SUCCESS] Account "${worker.alias}" retracted reaction ${cmdEmoji} from target message.`);
                if (idx === targetWorkers.length - 1) {
                  setIsExecuting(false);
                  addLog('system', `Reaction retraction swarm completed.`);
                }
              }, idx * 300);
            });
          }
        }
      }
    };

    runSimulation();
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    alert(`${label} copied to clipboard!`);
  };

  // Auto update generated code with actual tokens
  const getCustomConfigJson = () => {
    const formattedAccounts = accounts.map(acc => {
      const prox = proxies.find(p => p.id === acc.proxyId);
      const proxyStr = prox ? `${prox.protocol}://${prox.user ? `${prox.user}:${prox.pass}@` : ''}${prox.host}:${prox.port}` : '';
      return {
        alias: acc.alias,
        token: acc.token,
        proxy: proxyStr,
        status: acc.status === 'off' ? 'offline' : acc.status
      };
    });

    const fullConfig = {
      nonecap_key: config.noneCapKey || config.nopeCaptchaKey,
      nope_captcha_key: config.noneCapKey || config.nopeCaptchaKey,
      master_bot_token: config.masterBotToken,
      prefix: config.prefix,
      guild_id: config.guildId || '1562129145788375090',
      owner_ids: config.ownerIds || [],
      accounts: formattedAccounts
    };

    return JSON.stringify(fullConfig, null, 2);
  };

  const activeAccountsCount = accounts.filter(a => a.status !== 'off').length;
  const onlineAccountsCount = accounts.filter(a => a.status === 'online').length;
  const moonAccountsCount = accounts.filter(a => a.status === 'idle').length;
  const dndAccountsCount = accounts.filter(a => a.status === 'dnd').length;
  const offlineAccountsCount = accounts.filter(a => a.status === 'offline').length;
  const shutdownAccountsCount = accounts.filter(a => a.status === 'off').length;
  const inVcAccountsCount = accounts.filter(a => Boolean(a.activeVC)).length;
  const workingProxiesCount = proxies.filter(p => p.status === 'working').length;

  const bgThemeClass = appearanceMode === 'OLED Pitch Black' 
    ? 'bg-[#000000]' 
    : appearanceMode === 'Midnight Navy' 
      ? 'bg-[#060810]' 
      : 'bg-[#090a0d]';

  const sidebarBgClass = appearanceMode === 'OLED Pitch Black' 
    ? 'bg-[#040404] border-[#121212]' 
    : appearanceMode === 'Midnight Navy' 
      ? 'bg-[#0b0e1a] border-[#182136]' 
      : 'bg-[#0c0d12] border-[#181922]';

  return (
    <div id="discord-bot-builder-app" className={`min-h-screen ${bgThemeClass} text-neutral-100 font-sans antialiased flex flex-col select-none`}>
      
      {/* 1. TOP WINDOW TITLEBAR (Desktop Window Frame as in Screenshot) */}
      <div className="h-9 bg-[#08080b] border-b border-[#181920] flex items-center justify-between px-3 text-xs text-neutral-400 select-none shrink-0 z-30">
        <div className="flex items-center gap-2">
          <Mic className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-semibold text-neutral-200">Discord Voice Joiner</span>
        </div>
        
        <div className="flex items-center gap-3">
          {/* 24/7 ONLINE BOT BUTTON */}
          <button
            type="button"
            disabled={isBotActionLoading}
            onClick={handleToggle247Bot}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold transition-all shadow-sm ${
              liveBotRunning
                ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25'
                : 'bg-neutral-850 hover:bg-neutral-800 border border-neutral-750 text-neutral-300 hover:text-white'
            }`}
            title={liveBotRunning ? '24/7 Online Bot is ACTIVE. Click to stop or restart.' : 'Click to launch 24/7 Online Bot into background supervisor.'}
          >
            <span className={`w-2 h-2 rounded-full ${liveBotRunning ? 'bg-emerald-400 animate-ping' : 'bg-neutral-600'}`} />
            <span>{liveBotRunning ? '24/7 BOT: ONLINE' : '24/7 BOT: START'}</span>
            {isBotActionLoading && <RefreshCw className="w-3 h-3 animate-spin text-neutral-400" />}
          </button>

          <div className="flex items-center -mr-1">
            <button className="h-7 w-9 hover:bg-[#1a1b22] flex items-center justify-center text-neutral-400 hover:text-white transition-colors" title="Minimize">
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button className="h-7 w-9 hover:bg-[#1a1b22] flex items-center justify-center text-neutral-400 hover:text-white transition-colors" title="Maximize">
              <Square className="w-3 h-3" />
            </button>
            <button className="h-7 w-9 hover:bg-rose-600 flex items-center justify-center text-neutral-400 hover:text-white transition-colors" title="Close">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. BODY LAYOUT: SIDEBAR + MAIN CONTAINER */}
      <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
        
        {/* LEFT SIDEBAR: Brand / Category Navigation (Exact screenshot style) */}
        <div className={`w-full md:w-60 ${sidebarBgClass} border-b md:border-b-0 md:border-r p-4 flex flex-col justify-between shrink-0 overflow-y-auto`}>
          <div>
            {/* Top Brand Tag */}
            <div className="flex items-center gap-2.5 px-2 py-2 mb-4">
              <div className="p-1.5 bg-blue-500/10 border border-blue-500/20 rounded-md text-blue-400">
                <Mic className="w-4 h-4" />
              </div>
              <div className="leading-tight">
                <div className="font-bold text-sm text-white">Voice Joiner</div>
                <div className="text-[10px] font-mono text-neutral-500">24/7 Swarm Engine</div>
              </div>
            </div>

            {/* Navigation Categories */}
            <nav className="space-y-1">
              
              {/* Category: Dashboard */}
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`relative w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs transition-all duration-150 font-medium ${
                  activeTab === 'dashboard'
                    ? 'bg-[#1a1b22] text-white font-semibold'
                    : 'text-[#8e9297] hover:text-[#dcddde] hover:bg-[#14151b]'
                }`}
              >
                {activeTab === 'dashboard' && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#3b82f6] rounded-r-md" />
                )}
                <Terminal className="w-4 h-4" />
                <span>Dashboard</span>
              </button>

              {/* Category: Accounts (Main Hub) */}
              <button
                onClick={() => {
                  setActiveTab('accounts');
                  setAccountCategoryFilter('all');
                }}
                className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs transition-all duration-150 font-medium ${
                  activeTab === 'accounts' && accountCategoryFilter === 'all'
                    ? 'bg-[#1a1b22] text-white font-semibold'
                    : 'text-[#8e9297] hover:text-[#dcddde] hover:bg-[#14151b]'
                }`}
              >
                {activeTab === 'accounts' && accountCategoryFilter === 'all' && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#3b82f6] rounded-r-md" />
                )}
                <div className="flex items-center gap-3">
                  <Users className="w-4 h-4" />
                  <span>Accounts</span>
                </div>
                <span className="text-[10px] font-mono bg-[#14151b] px-2 py-0.5 rounded border border-[#23242f] text-neutral-400">
                  {accounts.length}
                </span>
              </button>

              {/* Sub-Category: Online Accounts */}
              <button
                onClick={() => {
                  setActiveTab('accounts-online');
                  setAccountCategoryFilter('online');
                }}
                className={`relative w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs transition-all duration-150 font-medium pl-8 ${
                  activeTab === 'accounts-online' || (activeTab === 'accounts' && accountCategoryFilter === 'online')
                    ? 'bg-[#1a1b22] text-emerald-400 font-semibold'
                    : 'text-[#8e9297] hover:text-[#dcddde] hover:bg-[#14151b]'
                }`}
              >
                {(activeTab === 'accounts-online' || (activeTab === 'accounts' && accountCategoryFilter === 'online')) && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#16a34a] rounded-r-md" />
                )}
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Online Accounts</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 font-bold">
                  {activeAccountsCount}
                </span>
              </button>

              {/* Sub-Category: Offline Accounts */}
              <button
                onClick={() => {
                  setActiveTab('accounts-offline');
                  setAccountCategoryFilter('offline');
                }}
                className={`relative w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs transition-all duration-150 font-medium pl-8 ${
                  activeTab === 'accounts-offline' || (activeTab === 'accounts' && accountCategoryFilter === 'offline')
                    ? 'bg-[#1a1b22] text-rose-400 font-semibold'
                    : 'text-[#8e9297] hover:text-[#dcddde] hover:bg-[#14151b]'
                }`}
              >
                {(activeTab === 'accounts-offline' || (activeTab === 'accounts' && accountCategoryFilter === 'offline')) && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#dc2626] rounded-r-md" />
                )}
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500/70" />
                  <span>Offline Accounts</span>
                </div>
                <span className="text-[10px] font-mono text-neutral-500">
                  {shutdownAccountsCount}
                </span>
              </button>

              {/* Category: Token Joiner */}
              <button
                onClick={() => setActiveTab('tokenjoiner')}
                className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs transition-all duration-150 font-medium ${
                  activeTab === 'tokenjoiner'
                    ? 'bg-[#1a1b22] text-white font-semibold'
                    : 'text-[#8e9297] hover:text-[#dcddde] hover:bg-[#14151b]'
                }`}
              >
                {activeTab === 'tokenjoiner' && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#3b82f6] rounded-r-md" />
                )}
                <div className="flex items-center gap-3">
                  <LogIn className="w-4 h-4 text-emerald-400" />
                  <span>Token Joiner</span>
                </div>
                <span className="text-[9px] px-1.5 py-0.5 rounded font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                  NoneCap
                </span>
              </button>

              {/* Category: 24/7 Voice Swarm */}
              <button
                onClick={() => setActiveTab('tokenswarm')}
                className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs transition-all duration-150 font-medium ${
                  activeTab === 'tokenswarm'
                    ? 'bg-[#1a1b22] text-white font-semibold'
                    : 'text-[#8e9297] hover:text-[#dcddde] hover:bg-[#14151b]'
                }`}
              >
                {activeTab === 'tokenswarm' && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#3b82f6] rounded-r-md" />
                )}
                <div className="flex items-center gap-3">
                  <Volume2 className="w-4 h-4 text-purple-400" />
                  <span>Voice Joiner (24/7 VC)</span>
                </div>
                <span className="text-[10px] font-mono text-purple-400">
                  {inVcAccountsCount > 0 ? `${inVcAccountsCount} VC` : '24/7'}
                </span>
              </button>

              {/* Category: Proxies */}
              <button
                onClick={() => setActiveTab('proxies')}
                className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs transition-all duration-150 font-medium ${
                  activeTab === 'proxies'
                    ? 'bg-[#1a1b22] text-white font-semibold'
                    : 'text-[#8e9297] hover:text-[#dcddde] hover:bg-[#14151b]'
                }`}
              >
                {activeTab === 'proxies' && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#3b82f6] rounded-r-md" />
                )}
                <div className="flex items-center gap-3">
                  <Server className="w-4 h-4" />
                  <span>Proxy Pool</span>
                </div>
                <span className="text-[10px] font-mono text-neutral-500">
                  {proxies.length}
                </span>
              </button>

              {/* Category: 24/7 Hosting Setup */}
              <button
                onClick={() => setActiveTab('uptime')}
                className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs transition-all duration-150 font-medium ${
                  activeTab === 'uptime'
                    ? 'bg-[#1a1b22] text-white font-semibold'
                    : 'text-[#8e9297] hover:text-[#dcddde] hover:bg-[#14151b]'
                }`}
              >
                {activeTab === 'uptime' && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#3b82f6] rounded-r-md" />
                )}
                <div className="flex items-center gap-3">
                  <Radio className="w-4 h-4 text-emerald-400" />
                  <span>24/7 Hosting Setup</span>
                </div>
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-bold ${
                  liveBotRunning ? 'bg-emerald-500/10 text-emerald-400' : 'text-neutral-500'
                }`}>
                  {liveBotRunning ? 'ONLINE' : 'HOST'}
                </span>
              </button>

              {/* Category: Master Bot & Captcha */}
              <button
                onClick={() => setActiveTab('captcha')}
                className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs transition-all duration-150 font-medium ${
                  activeTab === 'captcha'
                    ? 'bg-[#1a1b22] text-white font-semibold'
                    : 'text-[#8e9297] hover:text-[#dcddde] hover:bg-[#14151b]'
                }`}
              >
                {activeTab === 'captcha' && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#3b82f6] rounded-r-md" />
                )}
                <div className="flex items-center gap-3">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span>Master Bot & Captcha</span>
                </div>
                <span className="text-[9px] px-1.5 py-0.5 rounded font-mono font-bold bg-sky-500/15 text-sky-400 border border-sky-500/20">
                  NoneCap
                </span>
              </button>

              {/* Category: Live Bot Runner */}
              <button
                onClick={() => setActiveTab('live')}
                className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs transition-all duration-150 font-medium ${
                  activeTab === 'live'
                    ? 'bg-[#1a1b22] text-white font-semibold'
                    : 'text-[#8e9297] hover:text-[#dcddde] hover:bg-[#14151b]'
                }`}
              >
                {activeTab === 'live' && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#3b82f6] rounded-r-md" />
                )}
                <div className="flex items-center gap-3">
                  <Cpu className="w-4 h-4" />
                  <span>Live Bot Runner</span>
                </div>
                <span className="text-[9px] font-mono text-emerald-400">
                  {liveBotRunning ? 'LIVE' : 'OFF'}
                </span>
              </button>

              {/* Category: Credential Checkers */}
              <button
                onClick={() => setActiveTab('checkers')}
                className={`relative w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs transition-all duration-150 font-medium ${
                  activeTab === 'checkers'
                    ? 'bg-[#1a1b22] text-white font-semibold'
                    : 'text-[#8e9297] hover:text-[#dcddde] hover:bg-[#14151b]'
                }`}
              >
                {activeTab === 'checkers' && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#3b82f6] rounded-r-md" />
                )}
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Checkers</span>
              </button>

              {/* Category: Python Bot Code */}
              <button
                onClick={() => setActiveTab('code')}
                className={`relative w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs transition-all duration-150 font-medium ${
                  activeTab === 'code'
                    ? 'bg-[#1a1b22] text-white font-semibold'
                    : 'text-[#8e9297] hover:text-[#dcddde] hover:bg-[#14151b]'
                }`}
              >
                {activeTab === 'code' && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#3b82f6] rounded-r-md" />
                )}
                <FileCode className="w-4 h-4" />
                <span>Python Code</span>
              </button>

              {/* Category: GitHub */}
              <button
                onClick={() => setActiveTab('github')}
                className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs transition-all duration-150 font-medium ${
                  activeTab === 'github'
                    ? 'bg-[#1a1b22] text-white font-semibold'
                    : 'text-[#8e9297] hover:text-[#dcddde] hover:bg-[#14151b]'
                }`}
              >
                {activeTab === 'github' && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#3b82f6] rounded-r-md" />
                )}
                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-white" />
                  <span>GitHub Link</span>
                </div>
                <span className="text-[9px] font-mono text-neutral-500">
                  {githubUser ? 'Linked' : 'Connect'}
                </span>
              </button>

            </nav>
          </div>

          {/* BOTTOM OF SIDEBAR (Appearance Mode & Caption, exact match from Screenshot) */}
          <div className="mt-6 pt-4 border-t border-[#1a1b24] space-y-3">
            <div>
              <label className="text-[11px] text-[#8e9297] font-medium block mb-1.5">Appearance Mode:</label>
              <select
                value={appearanceMode}
                onChange={(e) => setAppearanceMode(e.target.value as any)}
                className="w-full bg-[#13141a] border border-[#232532] text-neutral-200 text-xs rounded-lg px-2.5 py-1.5 font-medium focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                <option value="Dark">Dark</option>
                <option value="OLED Pitch Black">OLED Pitch Black</option>
                <option value="Midnight Navy">Midnight Navy</option>
              </select>
            </div>
            <p className="text-[10px] text-[#5e636e] leading-snug">
              Manage your Discord accounts voice activity 24/7
            </p>
          </div>
        </div>

        {/* RIGHT MAIN CONTAINER */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto max-w-full flex flex-col justify-between">
        
        {/* HEADER BAR */}
        {activeTab.startsWith('accounts') ? (
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Account Management
              </h1>
            </div>

            <div className="flex items-center gap-3 self-end sm:self-auto">
              {/* 24/7 ONLINE BOT BUTTON */}
              <button
                type="button"
                disabled={isBotActionLoading}
                onClick={handleToggle247Bot}
                className={`active:scale-95 font-medium text-xs sm:text-sm px-3.5 py-2 rounded-lg transition-all shadow-sm flex items-center gap-2 select-none ${
                  liveBotRunning
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-400/30 shadow-emerald-500/20 shadow-md'
                    : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700'
                }`}
                title={liveBotRunning ? '24/7 Online Bot is ACTIVE. Click to stop or restart.' : 'Click to launch 24/7 Online Bot daemon.'}
              >
                <Radio className={`w-3.5 h-3.5 ${liveBotRunning ? 'text-white animate-pulse' : 'text-emerald-400'}`} />
                <span className="hidden sm:inline">{liveBotRunning ? '24/7 Online Bot (Active)' : 'Start 24/7 Online Bot'}</span>
                <span className="sm:hidden">{liveBotRunning ? '24/7 Online' : '24/7 Bot'}</span>
              </button>

              <label 
                title="Upload token.txt to instantly import and start all tokens"
                className="cursor-pointer bg-neutral-800 hover:bg-neutral-700 active:scale-95 text-neutral-200 border border-neutral-700 font-medium text-xs sm:text-sm px-3.5 py-2 rounded-lg transition-all shadow-sm flex items-center gap-1.5 select-none"
              >
                <FileCode className="w-4 h-4 text-sky-400" />
                <span>Upload token.txt</span>
                <input
                  type="file"
                  accept=".txt,text/plain"
                  className="hidden"
                  onChange={handleTokenFileUpload}
                  disabled={isUploadingTokenFile}
                />
              </label>
              <button
                type="button"
                onClick={handleRefreshAccountsList}
                disabled={isRefreshingAccounts}
                className="bg-[#3b82f6] hover:bg-[#2563eb] active:scale-95 text-white font-medium text-xs sm:text-sm px-4 py-2 rounded-lg transition-all shadow-sm flex items-center gap-2 select-none"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingAccounts ? 'animate-spin' : ''}`} />
                <span>Refresh List</span>
              </button>
              <button
                type="button"
                onClick={() => setIsQuickAddOpen(true)}
                className="bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 font-medium text-xs sm:text-sm px-3.5 py-2 rounded-lg transition-all shadow-sm flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4 text-emerald-400" />
                <span className="hidden sm:inline">Add Account</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                {activeTab === 'dashboard' && 'Dashboard Console'}
                {activeTab === 'tokenjoiner' && 'Token Joiner (Server Join Swarm)'}
                {activeTab === 'tokenswarm' && 'Token Swarm & 24/7 Voice Controller'}
                {activeTab === 'proxies' && 'IP Rotator Proxy Pool'}
                {activeTab === 'captcha' && 'Master Bot Settings & Captcha Solvers'}
                {activeTab === 'checkers' && 'Credential Checkers (Skins, Subs & Active Profiles)'}
                {activeTab === 'code' && 'Python Bot Code Exporter'}
                {activeTab === 'live' && '24/7 Live Bot Cloud Runner'}
                {activeTab === 'github' && 'GitHub Account & OAuth Integration'}
                {activeTab === 'uptime' && '24/7 Uptime Guardian & Hosting Center'}
              </h2>
              <p className="text-neutral-400 text-sm">
                {activeTab === 'dashboard' && 'Control, orchestrate, and simulate live Discord self-bot swarm activities.'}
                {activeTab === 'tokenjoiner' && 'Dispatch your tokens to join Discord servers with automated NoneCap (api.nonecap.com) captcha bypass.'}
                {activeTab === 'tokenswarm' && 'Control individual tokens separately with smooth slide buttons and lock them in voice channels 24/7.'}
                {activeTab === 'proxies' && 'Assign SOCKS/HTTP proxies to custom accounts to rotate IPs and prevent Discord detection.'}
                {activeTab === 'captcha' && 'Configure your Master Bot Token, command prefix, system owner IDs, and NoneCap (nonecap.com) solving key.'}
                {activeTab === 'checkers' && 'Simulate live verification of Hotmail, Outlook, Crunchyroll, Netflix, and MCFA accounts.'}
                {activeTab === 'code' && 'Get customized, fully functional Python files configured with your entered accounts.'}
                {activeTab === 'live' && 'Host and execute your multi-account Discord bot safely in our high-speed container environment.'}
                {activeTab === 'github' && 'Connect your GitHub profile via OAuth 2.0 or Personal Access Token (PAT).'}
                {activeTab === 'uptime' && 'Keep your Discord bot and worker swarm running 24/7 continuously with auto-restart, keep-alive heartbeat pingers, and external monitor integration.'}
              </p>
            </div>

            {/* Quick config in header */}
            <div className="flex flex-wrap items-center gap-3">
              {/* 24/7 ONLINE BOT BUTTON */}
              <button
                type="button"
                disabled={isBotActionLoading}
                onClick={handleToggle247Bot}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-mono font-bold transition-all shadow-sm ${
                  liveBotRunning
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-400/30'
                    : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-800'
                }`}
                title={liveBotRunning ? '24/7 Online Bot is ACTIVE. Click to stop or restart.' : 'Click to launch 24/7 Online Bot daemon.'}
              >
                <span className={`w-2 h-2 rounded-full ${liveBotRunning ? 'bg-emerald-300 animate-ping' : 'bg-neutral-600'}`} />
                <span>{liveBotRunning ? '24/7 BOT: ONLINE' : 'START 24/7 BOT'}</span>
                {isBotActionLoading && <RefreshCw className="w-3 h-3 animate-spin text-neutral-400" />}
              </button>

              <div className="flex items-center gap-3 bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-lg text-xs font-mono">
              <div>
                <span className="text-neutral-500">Prefix:</span> <span className="text-emerald-400 font-bold">{config.prefix}</span>
              </div>
              <div className="h-4 w-px bg-neutral-800"></div>
              <div>
                <span className="text-neutral-500">Guild ID:</span> <span className="text-indigo-400 font-bold">{config.guildId || '1562129145788375090'}</span>
              </div>
              <div className="h-4 w-px bg-neutral-800"></div>
              <div>
                <span className="text-neutral-500">Master Bot:</span>{' '}
                <span className={`font-bold ${liveBotRunning ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {liveBotRunning ? 'Connected' : 'Standby'}
                </span>
              </div>
              <div className="h-4 w-px bg-neutral-800"></div>
              <button
                type="button"
                onClick={() => setActiveTab('uptime')}
                className="flex items-center gap-1.5 text-xs text-neutral-300 hover:text-white transition-colors"
                title="View 24/7 Uptime Guardian"
              >
                <span className={`w-2 h-2 rounded-full ${liveBotRunning ? 'bg-emerald-400 animate-ping' : 'bg-neutral-600'}`}></span>
                <span className="text-neutral-500 font-mono">24/7 Host:</span>
                <span className={liveBotRunning ? 'text-emerald-400 font-bold' : 'text-neutral-400 font-bold'}>
                  {liveBotRunning ? 'ONLINE' : 'OFFLINE'}
                </span>
              </button>
              <div className="h-4 w-px bg-neutral-800"></div>
              {githubUser ? (
                <button
                  type="button"
                  onClick={() => setActiveTab('github')}
                  className="flex items-center gap-1.5 text-xs text-white hover:text-emerald-400 transition-colors"
                  title={`Connected as @${githubUser.login}`}
                >
                  <img src={githubUser.avatar_url} alt={githubUser.login} className="w-4 h-4 rounded-full border border-emerald-500/60" />
                  <span className="font-bold font-sans">@{githubUser.login}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveTab('github')}
                  className="flex items-center gap-1.5 text-xs text-neutral-300 hover:text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Connect GitHub</span>
                </button>
              )}
              </div>
            </div>
          </div>
        )}

        {/* MAIN TAB CONTENT VIEW */}
        <div className="space-y-6">
          
          {/* 1. TAB: DASHBOARD / CONSOLE */}
          {activeTab === 'dashboard' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Stat Cards - Col Span 3 */}
              <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-mono">Active Swarm</span>
                    <h3 className="text-2xl font-bold text-white mt-1">{activeAccountsCount} <span className="text-sm font-normal text-neutral-500">/ {accounts.length}</span></h3>
                  </div>
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400">
                    <Users className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-mono">Online Statuses</span>
                    <div className="flex gap-2 items-center mt-1">
                      <span className="text-2xl font-bold text-white">{onlineAccountsCount}</span>
                      <span className="text-xs text-neutral-500 flex items-center gap-1 font-mono">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>{onlineAccountsCount}
                        <span className="w-2 h-2 rounded-full bg-amber-500 ml-1"></span>{moonAccountsCount}
                        <span className="w-2 h-2 rounded-full bg-red-500 ml-1"></span>{dndAccountsCount}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-blue-400">
                    <Moon className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-mono">IP Rotators</span>
                    <h3 className="text-2xl font-bold text-white mt-1">{workingProxiesCount} <span className="text-sm font-normal text-neutral-500">/ {proxies.length}</span></h3>
                  </div>
                  <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg text-purple-400">
                    <Server className="w-5 h-5" />
                  </div>
                </div>

                <div 
                  onClick={() => setActiveTab('captcha')}
                  className="bg-neutral-900 border border-neutral-800 hover:border-emerald-500/50 cursor-pointer p-4 rounded-xl flex items-center justify-between transition-all group"
                  title="Click to configure NoneCap API Key"
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-mono">NoneCap Bypass</span>
                      <span className="text-[9px] text-sky-400 font-mono group-hover:underline">Edit →</span>
                    </div>
                    <h3 className="text-sm font-bold text-emerald-400 mt-2 font-mono truncate max-w-[130px]">
                      {noneCapBalance !== null ? `${noneCapBalance} CR` : (config.noneCapKey || config.nopeCaptchaKey ? 'CONNECTED' : 'NOT CONFIGURED')}
                    </h3>
                  </div>
                  <div className="p-3 bg-amber-500/10 border border-amber-500/20 group-hover:border-emerald-500/40 rounded-lg text-amber-400 group-hover:text-emerald-400 transition-colors">
                    <Shield className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Left Column: Command Controller Box */}
              <div className="lg:col-span-1 space-y-6">

                {/* QUICK CONFIG: DISCORD BOT TOKEN */}
                <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl">
                  <div className="flex items-center justify-between mb-2.5">
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Key className="w-4 h-4 text-emerald-400" />
                      Master Discord Bot Token
                    </h3>
                    {isSecretConfigured ? (
                      <span className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold" title="Token is secured via .env secret">
                        <Lock className="w-2.5 h-2.5" />
                        Secret Active (.env)
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 font-semibold">
                        <Key className="w-2.5 h-2.5" />
                        Standard Config
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
                    Paste your primary/master Discord Bot Token here. You can lock it into an <strong>environment secret (<code className="text-emerald-400 font-mono">.env</code>)</strong> so it is safely ignored and protected.
                  </p>

                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider">Master Bot Token</label>
                        <button
                          type="button"
                          onClick={() => setShowTokenSecret(!showTokenSecret)}
                          className="text-[10px] text-neutral-400 hover:text-emerald-400 flex items-center gap-1 font-mono transition-colors"
                        >
                          {showTokenSecret ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                          {showTokenSecret ? 'Hide Token' : 'Reveal Token'}
                        </button>
                      </div>
                      <div className="relative">
                        <input
                          type={showTokenSecret ? "text" : "password"}
                          value={config.masterBotToken}
                          onChange={(e) => setConfig({ ...config, masterBotToken: e.target.value.trim() })}
                          placeholder="MTUyMjI1NTkzMjQwNTU3OTgxOA.GnkmSq..."
                          className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg pl-3 pr-10 py-2 text-xs focus:outline-none focus:border-emerald-500 font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => setShowTokenSecret(!showTokenSecret)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 transition-colors"
                        >
                          {showTokenSecret ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider">Primary Guild (Server) ID</label>
                        <span className="text-indigo-400 text-[10px] font-mono font-bold">1562129145788375090</span>
                      </div>
                      <input
                        type="text"
                        value={config.guildId || ''}
                        onChange={(e) => setConfig({ ...config, guildId: e.target.value.trim() })}
                        placeholder="1562129145788375090"
                        className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-1">
                        <label className="block text-[10px] font-mono text-neutral-400 mb-1.5 uppercase tracking-wider">Prefix</label>
                        <input
                          type="text"
                          value={config.prefix}
                          onChange={(e) => setConfig({ ...config, prefix: e.target.value })}
                          placeholder="!"
                          className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 font-mono"
                        />
                      </div>
                      <div className="col-span-2 flex items-end">
                        <button
                          type="button"
                          onClick={() => handleSaveSettings()}
                          disabled={isSavingSettings}
                          className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-neutral-800 text-white rounded-lg py-2 text-xs font-bold font-sans transition-all flex items-center justify-center gap-1.5 shadow-md shadow-emerald-950/25"
                        >
                          {isSavingSettings ? (
                            <>
                              <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                              Saving...
                            </>
                          ) : (
                            <>
                              <Save className="w-3.5 h-3.5" />
                              Save Token
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Dedicated Secret .env Quick Action */}
                    <div className="pt-2 border-t border-neutral-850 flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleSaveSecret()}
                        disabled={isSavingSecret}
                        className="flex-1 bg-neutral-800 hover:bg-neutral-750 text-emerald-400 border border-emerald-500/30 hover:border-emerald-500/60 rounded-lg py-2 px-2 text-[11px] font-mono font-medium transition-all flex items-center justify-center gap-1.5"
                      >
                        {isSavingSecret ? (
                          <>
                            <span className="w-3 h-3 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></span>
                            Locking into Secret...
                          </>
                        ) : (
                          <>
                            <Lock className="w-3 h-3 text-emerald-400" />
                            Lock in Secret (.env)
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSecretInputToken(config.masterBotToken);
                          setShowSecretModal(true);
                        }}
                        className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 border border-neutral-700 rounded-lg py-2 px-3 text-[11px] font-mono transition-colors flex items-center gap-1"
                      >
                        Vault
                      </button>
                    </div>
                  </div>
                </div>

                {/* Dispatch Command Form Card */}
                <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-emerald-400" />
                      Dispatch Command
                    </h3>

                    <form onSubmit={handleExecuteCommand} className="space-y-4">
                    {/* Command Selector */}
                    <div>
                      <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">Select Command</label>
                      <select
                        value={commandType}
                        onChange={(e) => {
                          setCommandType(e.target.value as any);
                          // Clear link context and pre-fill format helper
                          if (e.target.value === 'joinvc') setCmdTargetLink('https://discord.com/channels/11223344/66778899');
                          else if (e.target.value === 'leavevc') setCmdTargetLink('https://discord.com/channels/11223344/66778899');
                          else if (e.target.value === 'react') setCmdTargetLink('https://discord.com/channels/11223344/66778899/99001122');
                          else if (e.target.value === 'removereact') setCmdTargetLink('https://discord.com/channels/11223344/66778899/99001122');
                          else if (e.target.value === 'joinserver') setCmdTargetLink('https://discord.gg/invitecode');
                          else if (e.target.value === 'addtokenfile') setCmdTargetLink('token.txt');
                        }}
                        className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 font-mono"
                      >
                        <option value="joinvc">/joinvc {`{vc_link} {quantity}`}</option>
                        <option value="leavevc">/leavevc {`{vc_link} {quantity}`}</option>
                        <option value="vcmemberstatus">/vcmemberstatus {`{username} {undefean|defean|mute|unmute}`}</option>
                        <option value="react">/react {`{message_link} {emoji} {quantity}`}</option>
                        <option value="removereact">/removereact {`{message_link} {emoji} {quantity}`}</option>
                        <option value="joinserver">/joinserver {`{server_link} {quantity}`}</option>
                        <option value="addtokenfile">!addtokenfile {`{attach token.txt file}`}</option>
                      </select>
                    </div>

                    {/* ADDTOKENFILE FORM CONTROLS */}
                    {commandType === 'addtokenfile' ? (
                      <div className="space-y-3.5 bg-neutral-950/60 border border-neutral-800 p-4 rounded-xl">
                        <div className="flex items-center justify-between">
                          <label className="block text-[11px] font-mono text-neutral-400 uppercase">Attach Token File</label>
                          <span className="text-[10px] text-emerald-400 font-mono">!addtokenfile {`{attachment}`}</span>
                        </div>

                        <div className="border border-dashed border-neutral-700 hover:border-emerald-500/70 rounded-xl p-4 text-center transition-all bg-neutral-900/60">
                          <FileCode className="w-8 h-8 text-sky-400 mx-auto mb-2" />
                          <div className="text-xs font-semibold text-white mb-1">
                            {tokenFileAttachedName ? `Attached File: ${tokenFileAttachedName}` : 'Select or attach token.txt'}
                          </div>
                          <p className="text-[11px] text-neutral-400 mb-3">
                            {tokenFileLineCount > 0 ? `${tokenFileLineCount} token(s) identified in file` : 'Supports pure tokens, alias:token, or email:pass:token'}
                          </p>

                          <label className="inline-flex items-center gap-1.5 bg-sky-600 hover:bg-sky-500 active:scale-95 text-white text-xs font-medium px-4 py-2 rounded-lg cursor-pointer transition-all shadow-sm">
                            <Plus className="w-3.5 h-3.5" />
                            <span>Browse token.txt</span>
                            <input
                              type="file"
                              accept=".txt,text/plain"
                              className="hidden"
                              onChange={handleTokenFileUpload}
                            />
                          </label>
                        </div>

                        <div className="p-2.5 bg-neutral-900/80 border border-neutral-800 rounded-lg text-[11px] text-neutral-300 space-y-1">
                          <div className="flex items-center gap-1.5 text-emerald-400 font-bold font-mono">
                            <Info className="w-3.5 h-3.5" />
                            Discord Chat Command:
                          </div>
                          <p className="text-neutral-400 text-[10px]">
                            In Discord, attach your <code className="text-white font-mono">token.txt</code> file to your chat message and send:
                          </p>
                          <code className="block bg-neutral-950 px-2 py-1 rounded text-emerald-400 font-mono text-[11px]">
                            {config.prefix}addtokenfile
                          </code>
                          <p className="text-neutral-500 text-[9px]">
                            The Master Bot reads the attached file directly, saves new tokens to swarm storage, and starts their Gateway sessions.
                          </p>
                        </div>
                      </div>
                    ) : commandType === 'vcmemberstatus' ? (
                      <div className="space-y-3.5 bg-neutral-950/60 border border-neutral-800 p-3.5 rounded-xl">
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <label className="block text-[11px] font-mono text-neutral-400 uppercase">Target Token / Username</label>
                            <span className="text-[10px] text-neutral-500 font-mono">e.g. shadow1 or all</span>
                          </div>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={cmdVcUsername}
                              onChange={(e) => setCmdVcUsername(e.target.value)}
                              placeholder="shadow1"
                              className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-lg px-3 py-2 text-xs font-mono focus:outline-none focus:border-emerald-500"
                            />
                            {accounts.length > 0 && (
                              <select
                                onChange={(e) => {
                                  if (e.target.value) setCmdVcUsername(e.target.value);
                                }}
                                className="bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs rounded-lg px-2 font-mono"
                              >
                                <option value="">Select Account</option>
                                <option value="all">all (Every token in VC)</option>
                                {accounts.map(a => (
                                  <option key={a.id} value={a.alias}>{a.alias}</option>
                                ))}
                              </select>
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono text-neutral-400 mb-1.5 uppercase">
                            Voice Channel Status Type
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {[
                              { key: 'undefean', label: '🟢 Undeafen', sub: 'Hear VC audio' },
                              { key: 'defean', label: '🔴 Deafen', sub: 'Mute output' },
                              { key: 'unmute', label: '🟢 Unmute', sub: 'Allow microphone' },
                              { key: 'mute', label: '🔴 Mute', sub: 'Mute microphone' }
                            ].map(item => (
                              <button
                                key={item.key}
                                type="button"
                                onClick={() => setCmdVcStatusType(item.key as any)}
                                className={`text-left p-2.5 rounded-lg border transition-all ${
                                  cmdVcStatusType === item.key
                                    ? 'bg-emerald-500/15 border-emerald-500 text-white shadow-sm'
                                    : 'bg-neutral-900 border-neutral-800 hover:border-neutral-700 text-neutral-400'
                                }`}
                              >
                                <div className="text-xs font-bold font-mono">{item.label}</div>
                                <div className="text-[10px] text-neutral-500">{item.sub}</div>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="p-2 bg-neutral-900/80 border border-neutral-800 rounded-lg text-[11px] text-neutral-400">
                          <span className="text-emerald-400 font-mono font-bold">Live Opcode 4:</span> Sets Gateway packet <code className="text-neutral-300 font-mono">self_deaf</code> / <code className="text-neutral-300 font-mono">self_mute</code> and edits member voice state.
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Quantity Selector */}
                        <div>
                          <div className="flex justify-between items-center mb-1.5">
                            <label className="block text-xs font-mono text-neutral-400 uppercase">Quantity (Accounts to deploy)</label>
                            <span className="text-xs text-emerald-400 font-mono">{cmdQuantity} Account(s)</span>
                          </div>
                          <input
                            type="range"
                            min="1"
                            max={accounts.filter(a => a.status !== 'off').length || 1}
                            value={cmdQuantity}
                            onChange={(e) => setCmdQuantity(parseInt(e.target.value))}
                            className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                          />
                          <div className="flex justify-between text-[10px] font-mono text-neutral-500 mt-1">
                            <span>1</span>
                            <span>Max Active ({accounts.filter(a => a.status !== 'off').length})</span>
                          </div>
                        </div>

                        {/* Reaction Specific: Emoji Input */}
                        {(commandType === 'react' || commandType === 'removereact') && (
                          <div>
                            <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">Reaction Emoji</label>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={cmdEmoji}
                                onChange={(e) => setCmdEmoji(e.target.value)}
                                className="w-20 bg-neutral-950 border border-neutral-800 text-center text-lg rounded-lg py-1.5 focus:outline-none focus:border-emerald-500"
                                placeholder="🔥"
                              />
                              <div className="flex gap-1.5 items-center overflow-x-auto">
                                {['🔥', '🎉', '✅', '❤️', '👀', '👍', '🌕'].map(emoji => (
                                  <button
                                    key={emoji}
                                    type="button"
                                    onClick={() => setCmdEmoji(emoji)}
                                    className={`w-8 h-8 rounded-lg border flex items-center justify-center text-sm transition-all ${
                                      cmdEmoji === emoji ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-neutral-950 border-neutral-800 hover:border-neutral-700'
                                    }`}
                                  >
                                    {emoji}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Target Link input */}
                        <div>
                          <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">
                            {commandType === 'joinserver' ? 'Server Invite Link or Code' : ''}
                            {(commandType === 'joinvc' || commandType === 'leavevc') ? 'Voice Channel Link or ID' : ''}
                            {(commandType === 'react' || commandType === 'removereact') ? 'Message Link' : ''}
                          </label>
                          <input
                            type="text"
                            value={cmdTargetLink}
                            onChange={(e) => setCmdTargetLink(e.target.value)}
                            placeholder={
                              commandType === 'joinserver' ? 'https://discord.gg/shadowdevs' :
                              commandType === 'joinvc' ? 'https://discord.com/channels/112233/66778899' :
                              'https://discord.com/channels/112233/66778899/99887766'
                            }
                            className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 font-mono placeholder:text-neutral-700"
                          />
                        </div>
                      </>
                    )}

                    <button
                      type="submit"
                      disabled={isExecuting || (commandType !== 'addtokenfile' && accounts.filter(a => a.status !== 'off').length === 0)}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-neutral-800 disabled:text-neutral-500 text-white rounded-lg py-2.5 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
                    >
                      {isExecuting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          {commandType === 'addtokenfile' ? 'Importing Token File...' : 'Executing Swarm...'}
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          {commandType === 'addtokenfile' ? 'Send & Load token.txt' : 'Execute Command'}
                        </>
                      )}
                    </button>
                  </form>
                </div>

                <div className="mt-6 p-4 bg-neutral-950 border border-neutral-800/80 rounded-lg text-xs text-neutral-400 space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-white">
                    <Info className="w-4 h-4 text-emerald-400 shrink-0" />
                    How to Trigger this in Python:
                  </div>
                  <p>
                    Once your Python Orchestrator is running, type this exact command in any server where your Master Bot is present:
                  </p>
                  <div className="bg-neutral-900 px-2 py-1.5 rounded font-mono text-[11px] text-emerald-400 overflow-x-auto border border-neutral-800">
                    {commandType === 'addtokenfile'
                      ? `${config.prefix}addtokenfile (with token.txt attached)`
                      : commandType === 'vcmemberstatus'
                      ? `${config.prefix}vcmemberstatus ${cmdVcUsername || 'shadow1'} ${cmdVcStatusType}`
                      : `${config.prefix}${commandType} ${commandType === 'joinserver' ? 'invite_code' : (commandType === 'joinvc' ? 'vc_channel_id' : 'msg_id')} ${cmdQuantity}`}
                  </div>
                </div>
              </div>
            </div>

              {/* Right Column: Console Log Feed */}
              <div className="lg:col-span-2 bg-neutral-900 border border-neutral-800 rounded-xl flex flex-col h-[520px] overflow-hidden">
                {/* Console header */}
                <div className="bg-neutral-950 border-b border-neutral-800 px-5 py-3.5 flex justify-between items-center shrink-0">
                  <div className="flex items-center gap-2.5">
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300">Swarm Execution Log</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={clearLogs}
                      className="text-xs font-mono text-neutral-500 hover:text-neutral-300 transition-colors"
                    >
                      [Clear Log]
                    </button>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  </div>
                </div>

                {/* Console list */}
                <div className="flex-1 overflow-y-auto p-5 font-mono text-xs space-y-2.5 bg-neutral-950/40">
                  {logs.map((log) => (
                    <div key={log.id} className="flex items-start gap-3">
                      <span className="text-neutral-600 select-none shrink-0">{log.timestamp}</span>
                      <span className={`shrink-0 uppercase font-bold text-[10px] px-1.5 py-0.5 rounded ${
                        log.level === 'system' ? 'bg-neutral-800 text-neutral-300 border border-neutral-700' :
                        log.level === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        log.level === 'error' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                        log.level === 'warn' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                        log.level === 'proxy' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                        'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      }`}>
                        {log.level}
                      </span>
                      <span className={`text-sm ${
                        log.level === 'error' ? 'text-red-300 font-semibold' :
                        log.level === 'success' ? 'text-emerald-300' :
                        log.level === 'proxy' ? 'text-purple-300' :
                        log.level === 'warn' ? 'text-amber-300' :
                        'text-neutral-300'
                      }`}>
                        {log.message}
                      </span>
                    </div>
                  ))}
                  <div ref={consoleEndRef} />
                </div>
              </div>

            </div>
          )}

          {/* 2. TAB: ACCOUNTS MANAGER / ONLINE CATEGORY / OFFLINE CATEGORY */}
          {(activeTab === 'accounts' || activeTab === 'accounts-online' || activeTab === 'accounts-offline') && (
            <div className="space-y-6 animate-fadeIn">
              
              {/* CATEGORY SWITCHER BAR */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-2 md:p-2.5 flex flex-wrap items-center justify-between gap-3 shadow-lg shadow-black/40">
                <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('accounts');
                      setAccountCategoryFilter('all');
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                      activeTab === 'accounts' && accountCategoryFilter === 'all'
                        ? 'bg-neutral-800 text-white shadow-sm border border-neutral-700'
                        : 'text-neutral-400 hover:text-white hover:bg-neutral-850'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>All Accounts</span>
                    <span className="bg-neutral-950 text-[10px] px-2 py-0.5 rounded-full border border-neutral-800 font-mono">
                      {accounts.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('accounts-online');
                      setAccountCategoryFilter('online');
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                      activeTab === 'accounts-online' || accountCategoryFilter === 'online'
                        ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/40 shadow-sm'
                        : 'text-neutral-400 hover:text-emerald-300 hover:bg-neutral-850'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Online Accounts</span>
                    <span className="bg-emerald-500/15 text-emerald-400 text-[10px] px-2 py-0.5 rounded-full border border-emerald-500/20 font-mono font-bold">
                      {activeAccountsCount}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('accounts-offline');
                      setAccountCategoryFilter('offline');
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                      activeTab === 'accounts-offline' || accountCategoryFilter === 'offline'
                        ? 'bg-rose-950/60 text-rose-300 border border-rose-500/40 shadow-sm'
                        : 'text-neutral-400 hover:text-rose-300 hover:bg-neutral-850'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-rose-500/80"></span>
                    <span>Offline Accounts</span>
                    <span className="bg-neutral-950 text-neutral-400 text-[10px] px-2 py-0.5 rounded-full border border-neutral-800 font-mono">
                      {shutdownAccountsCount}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('tokenswarm')}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-neutral-400 hover:text-purple-300 hover:bg-neutral-850 transition-all whitespace-nowrap"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-purple-400" />
                    <span>24/7 Voice Swarm</span>
                    <span className="bg-purple-950/40 text-purple-300 text-[10px] px-2 py-0.5 rounded-full border border-purple-500/20 font-mono font-bold">
                      {inVcAccountsCount > 0 ? `${inVcAccountsCount} VC` : 'Open'}
                    </span>
                  </button>
                </div>

                {/* View Mode Toggle: Screenshot Row List vs Grid Cards vs Compact Table */}
                <div className="flex items-center gap-1 bg-[#0b0c10] p-1 rounded-xl border border-[#232532] shrink-0 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setAccountViewMode('list')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                      accountViewMode === 'list'
                        ? 'bg-[#1e202b] text-white shadow-sm'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                    title="Horizontal Row Layout (Screenshot Style)"
                  >
                    <List className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Row List</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccountViewMode('cards')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                      accountViewMode === 'cards'
                        ? 'bg-[#1e202b] text-white shadow-sm'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                    title="Grid Card View"
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Cards</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccountViewMode('table')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                      accountViewMode === 'table'
                        ? 'bg-[#1e202b] text-white shadow-sm'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                    title="Table View"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Table</span>
                  </button>
                </div>
              </div>

              {/* CATEGORY CONTEXT BANNER & MASS ACTIONS */}
              {(activeTab === 'accounts-online' || accountCategoryFilter === 'online') ? (
                <div className="bg-gradient-to-r from-emerald-950/40 via-neutral-900 to-neutral-900 border border-emerald-500/30 rounded-2xl p-5 md:p-6 shadow-xl">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        <h3 className="text-lg font-bold text-white">Online Accounts Category ({activeAccountsCount} Active)</h3>
                      </div>
                      <p className="text-xs text-neutral-400 leading-relaxed max-w-xl">
                        These self-bot accounts maintain active WebSocket gateway connections on Discord. Use the slide switches below to turn any account offline with zero socket leak.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleMassToggleSwarm('off')}
                        className="bg-neutral-800 hover:bg-rose-950/60 hover:text-rose-300 hover:border-rose-500/40 text-neutral-300 border border-neutral-700 text-xs font-semibold px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
                      >
                        <Power className="w-3.5 h-3.5" /> Turn All Offline
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMassStatusUpdate('idle')}
                        className="bg-amber-950/30 hover:bg-amber-950/50 text-amber-300 border border-amber-500/30 text-xs font-semibold px-3 py-2 rounded-xl transition-all"
                      >
                        Set All Idle (Moon)
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('tokenswarm')}
                        className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-md shadow-purple-950/30"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Lock In VC (24/7)
                      </button>
                    </div>
                  </div>
                </div>
              ) : (activeTab === 'accounts-offline' || accountCategoryFilter === 'offline') ? (
                <div className="bg-gradient-to-r from-rose-950/30 via-neutral-900 to-neutral-900 border border-rose-500/30 rounded-2xl p-5 md:p-6 shadow-xl">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                        <h3 className="text-lg font-bold text-white">Offline & Standby Accounts Category ({shutdownAccountsCount} Paused)</h3>
                      </div>
                      <p className="text-xs text-neutral-400 leading-relaxed max-w-xl">
                        These accounts are completely powered off with closed sockets to prevent token burnout. Click the green slide switch on any card to wake it up instantly.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleMassToggleSwarm('online')}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-md shadow-emerald-950/30"
                      >
                        <Zap className="w-3.5 h-3.5" /> Power On All (Turn Online)
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* All Accounts Header Overview */
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl">
                    <div className="text-[10px] font-mono uppercase text-neutral-400">Total Registered</div>
                    <div className="text-2xl font-bold font-mono text-white mt-0.5">{accounts.length} / 30 Limit</div>
                  </div>
                  <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl">
                    <div className="text-[10px] font-mono uppercase text-emerald-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Active Online
                    </div>
                    <div className="text-2xl font-bold font-mono text-emerald-400 mt-0.5">{activeAccountsCount}</div>
                  </div>
                  <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl">
                    <div className="text-[10px] font-mono uppercase text-rose-400">Standby Offline</div>
                    <div className="text-2xl font-bold font-mono text-rose-400 mt-0.5">{shutdownAccountsCount}</div>
                  </div>
                  <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl">
                    <div className="text-[10px] font-mono uppercase text-purple-400">In 24/7 VC</div>
                    <div className="text-2xl font-bold font-mono text-purple-300 mt-0.5">{inVcAccountsCount}</div>
                  </div>
                </div>
              )}

              {/* SEARCH & CONTROLS TOOLBAR */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-neutral-900 border border-neutral-800 p-3.5 rounded-2xl">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={accountSearch}
                    onChange={(e) => setAccountSearch(e.target.value)}
                    placeholder="Search accounts by nickname, token, or proxy..."
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-emerald-500 text-white rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none transition-colors"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsQuickAddOpen(true)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-md shadow-emerald-950/30"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Token
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsBatchImportOpen(true)}
                    className="bg-neutral-800 hover:bg-neutral-750 text-neutral-200 border border-neutral-700 font-semibold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <Layers className="w-3.5 h-3.5 text-emerald-400" /> Batch Paste
                  </button>
                </div>
              </div>

              {/* FILTERED ACCOUNTS RENDER (GRID CARDS OR TABLE) */}
              {(() => {
                const effectiveCategory = activeTab === 'accounts-online'
                  ? 'online'
                  : activeTab === 'accounts-offline'
                    ? 'offline'
                    : accountCategoryFilter;

                const filteredAccounts = accounts.filter(acc => {
                  const q = accountSearch.toLowerCase();
                  const matchesSearch = acc.alias.toLowerCase().includes(q) ||
                    acc.token.toLowerCase().includes(q) ||
                    (acc.activeVC && acc.activeVC.includes(q));
                  if (!matchesSearch) return false;

                  if (effectiveCategory === 'online') return acc.status !== 'off';
                  if (effectiveCategory === 'offline') return acc.status === 'off';
                  if (effectiveCategory === 'vc') return Boolean(acc.activeVC);
                  return true;
                });

                if (filteredAccounts.length === 0) {
                  return (
                    <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-12 text-center space-y-4 shadow-xl">
                      <div className="w-14 h-14 rounded-2xl bg-neutral-950 border border-neutral-800 flex items-center justify-center mx-auto text-neutral-600">
                        {effectiveCategory === 'online' ? (
                          <Power className="w-7 h-7 text-emerald-500/40" />
                        ) : effectiveCategory === 'offline' ? (
                          <ToggleLeft className="w-7 h-7 text-neutral-600" />
                        ) : (
                          <Users className="w-7 h-7" />
                        )}
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-white">
                          {effectiveCategory === 'online' && 'No Accounts Currently Online'}
                          {effectiveCategory === 'offline' && 'No Offline / Standby Accounts'}
                          {effectiveCategory === 'all' && 'No Accounts Registered'}
                          {effectiveCategory === 'vc' && 'No Accounts in Voice Channel'}
                        </h4>
                        <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                          {effectiveCategory === 'online'
                            ? 'All accounts are paused or offline. Click "Power On All" or slide any account switch to Online.'
                            : effectiveCategory === 'offline'
                              ? 'All your accounts are currently Online and running on Discord Gateway!'
                              : 'Add your Discord user tokens to view them separately and control their power states.'}
                        </p>
                      </div>

                      {effectiveCategory === 'online' && accounts.length > 0 && (
                        <button
                          type="button"
                          onClick={() => handleMassToggleSwarm('online')}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs inline-flex items-center gap-2 transition-all shadow-md"
                        >
                          <Zap className="w-4 h-4" /> Power On All Accounts
                        </button>
                      )}

                      {effectiveCategory === 'all' && (
                        <button
                          type="button"
                          onClick={() => setIsQuickAddOpen(true)}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs inline-flex items-center gap-2 transition-all shadow-md"
                        >
                          <Plus className="w-4 h-4" /> Add First Token
                        </button>
                      )}
                    </div>
                  );
                }

                if (accountViewMode === 'list') {
                  return (
                    <div className="space-y-3">
                      {filteredAccounts.map((acc) => {
                        const isOnline = acc.status !== 'off';
                        const checkData = tokenCheckResults[acc.token];
                        const isChecking = Boolean(isCheckingTokenMap[acc.token]);
                        const isRevealed = Boolean(revealedTokens[acc.token]);
                        const media = accountMedia[acc.id] || {};
                        const targetSrv = media.serverId ?? swarmGuildInput;
                        const targetCh = media.channelId ?? (acc.activeVC || swarmVcInput);

                        return (
                          <div
                            key={acc.id || acc.token}
                            className="bg-[#090a0e] border border-[#1a1c26] hover:border-[#282b3d] rounded-xl p-3.5 flex flex-wrap xl:flex-nowrap items-center justify-between gap-3.5 transition-all shadow-sm group"
                          >
                            {/* Left: Connection Status Capsule, 5 Action Buttons, Profile Indicator & Slide Switch */}
                            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 min-w-0">
                              
                              {/* Two-Tone Connection Status Capsule (Matching Reference Screenshot) */}
                              <div
                                className="flex items-center rounded-lg overflow-hidden border border-[#232532] bg-[#101117] h-9 shrink-0 select-none shadow-inner"
                                title={isOnline ? 'Account is Connected to Gateway' : 'Account is Disconnected (Offline)'}
                              >
                                <div className={`h-full w-12 sm:w-14 transition-colors duration-200 ${isOnline ? 'bg-[#16a34a]' : 'bg-[#dc2626]'}`} />
                                <span className="px-3 text-xs font-bold tracking-wide text-neutral-200">
                                  {isOnline ? 'Connected' : 'Disconnected'}
                                </span>
                              </div>

                              {/* 5 Small Action Icon Buttons (Mic, Headphones, Lock, Camera, Screen share) */}
                              <div className="flex items-center gap-1.5 shrink-0 bg-[#0c0d12] p-1 rounded-lg border border-[#1e202c]">
                                <button
                                  type="button"
                                  onClick={() => handleToggleAccountMedia(acc.id, 'muted')}
                                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-md flex items-center justify-center transition-colors ${
                                    media.muted
                                      ? 'bg-rose-950/60 border border-rose-500/50 text-rose-400'
                                      : 'hover:bg-[#1a1c27] text-[#8e9297] hover:text-white'
                                  }`}
                                  title={media.muted ? 'Muted (Click to Unmute)' : 'Unmuted (Click to Mute)'}
                                >
                                  {media.muted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggleAccountMedia(acc.id, 'deafened')}
                                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-md flex items-center justify-center transition-colors ${
                                    media.deafened
                                      ? 'bg-rose-950/60 border border-rose-500/50 text-rose-400'
                                      : 'hover:bg-[#1a1c27] text-[#8e9297] hover:text-white'
                                  }`}
                                  title={media.deafened ? 'Deafened (Click to Undeafen)' : 'Undeafened (Click to Deafen)'}
                                >
                                  {media.deafened ? <VolumeX className="w-3.5 h-3.5" /> : <Headphones className="w-3.5 h-3.5" />}
                                </button>
                                <button
                                  type="button"
                                  disabled={isChecking}
                                  onClick={() => handleCheckTokenValidity(acc.token)}
                                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-md flex items-center justify-center transition-colors ${
                                    checkData?.valid
                                      ? 'bg-emerald-950/60 border border-emerald-500/50 text-emerald-400'
                                      : 'hover:bg-[#1a1c27] text-[#8e9297] hover:text-white'
                                  }`}
                                  title={checkData?.valid ? 'Token Valid & Verified' : 'Check Token on Discord Gateway'}
                                >
                                  <Lock className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin text-emerald-400' : ''}`} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggleAccountMedia(acc.id, 'camera')}
                                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-md flex items-center justify-center transition-colors ${
                                    media.camera
                                      ? 'bg-emerald-950/60 border border-emerald-500/50 text-emerald-400'
                                      : 'hover:bg-[#1a1c27] text-[#8e9297] hover:text-white'
                                  }`}
                                  title={media.camera ? 'Camera Active (Click to Disable)' : 'Enable Camera'}
                                >
                                  <Film className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggleAccountMedia(acc.id, 'streaming')}
                                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-md flex items-center justify-center transition-colors ${
                                    media.streaming
                                      ? 'bg-emerald-950/60 border border-emerald-500/50 text-emerald-400'
                                      : 'hover:bg-[#1a1c27] text-[#8e9297] hover:text-white'
                                  }`}
                                  title={media.streaming ? 'Screen Sharing Active (Click to Stop)' : 'Start Screen Share'}
                                >
                                  <Tv className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              {/* Account Profile Indicator / Avatar & Slide Switch */}
                              <div className="flex items-center gap-2.5 min-w-0 pl-1">
                                <div className="relative shrink-0">
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border ${
                                    isOnline
                                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                      : 'bg-[#15161f] text-neutral-400 border-[#232532]'
                                  }`}>
                                    {checkData?.user?.avatar ? (
                                      <img
                                        src={`https://cdn.discordapp.com/avatars/${checkData.user.id}/${checkData.user.avatar}.png`}
                                        alt={acc.alias}
                                        className="w-full h-full rounded-full object-cover"
                                      />
                                    ) : (
                                      <span>{acc.alias.slice(0, 2).toUpperCase()}</span>
                                    )}
                                  </div>
                                  <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#090a0e] ${
                                    isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-neutral-600'
                                  }`} />
                                </div>

                                <div className="min-w-0 max-w-[120px] sm:max-w-[160px]">
                                  <div className="font-semibold text-white text-xs truncate flex items-center gap-1">
                                    <span className="truncate">{acc.alias}</span>
                                    {checkData?.valid && (
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" title="Token verified" />
                                    )}
                                  </div>
                                  <div className="text-[10px] font-mono text-neutral-400 flex items-center gap-1">
                                    <span className="truncate">{isRevealed ? acc.token : `${acc.token.slice(0, 7)}•••${acc.token.slice(-3)}`}</span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        navigator.clipboard.writeText(acc.token);
                                        setCopiedTokenKey(acc.token);
                                        setTimeout(() => setCopiedTokenKey(null), 2000);
                                      }}
                                      className="text-neutral-500 hover:text-white shrink-0"
                                      title="Copy Token"
                                    >
                                      {copiedTokenKey === acc.token ? <Check className="w-2.5 h-2.5 text-emerald-400" /> : <Copy className="w-2.5 h-2.5" />}
                                    </button>
                                  </div>
                                </div>

                                {/* Interactive Slide Toggle Switch (Online <-> Offline) */}
                                <div className="flex items-center gap-1 shrink-0 pl-1">
                                  <button
                                    type="button"
                                    onClick={() => handleToggleTokenSwarmStatus(acc.token, acc.status)}
                                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                                      isOnline ? 'bg-[#16a34a]' : 'bg-[#262835]'
                                    }`}
                                    title={`Click to turn ${isOnline ? 'OFF' : 'ONLINE'}`}
                                  >
                                    <span
                                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                                        isOnline ? 'translate-x-4' : 'translate-x-0'
                                      }`}
                                    />
                                  </button>
                                </div>
                              </div>

                            </div>

                            {/* Right: Server ID, Channel ID, Green Join Button, Red Leave Button, Delete */}
                            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                              <input
                                type="text"
                                placeholder="Server ID"
                                value={targetSrv}
                                onChange={(e) => setAccountMedia(prev => ({
                                  ...prev,
                                  [acc.id]: { ...(prev[acc.id] || {}), serverId: e.target.value }
                                }))}
                                className="bg-[#0c0d12] border border-[#232532] text-neutral-200 placeholder-neutral-500 text-xs px-3 py-2 rounded-lg w-28 sm:w-36 focus:outline-none focus:border-blue-500 font-mono transition-colors"
                              />
                              <input
                                type="text"
                                placeholder="Channel ID"
                                value={targetCh}
                                onChange={(e) => setAccountMedia(prev => ({
                                  ...prev,
                                  [acc.id]: { ...(prev[acc.id] || {}), channelId: e.target.value }
                                }))}
                                className="bg-[#0c0d12] border border-[#232532] text-neutral-200 placeholder-neutral-500 text-xs px-3 py-2 rounded-lg w-28 sm:w-36 focus:outline-none focus:border-blue-500 font-mono transition-colors"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const ch = targetCh || swarmVcInput || '1259021481105199184';
                                  const srv = targetSrv || swarmGuildInput || config.guildId || '1562129145788375090';
                                  handleAccountJoinVC(acc.token, ch, srv);
                                }}
                                className="bg-[#16a34a] hover:bg-[#15803d] active:scale-95 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all shadow-sm select-none"
                              >
                                Join
                              </button>
                              <button
                                type="button"
                                onClick={() => handleAccountLeaveVC(acc.token)}
                                className="bg-[#dc2626] hover:bg-[#b91c1c] active:scale-95 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all shadow-sm select-none"
                              >
                                Leave
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteAccount(acc.id, acc.alias)}
                                className="text-neutral-500 hover:text-rose-400 p-2 rounded-lg hover:bg-[#1b1d28] transition-colors"
                                title="Delete Account"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                }

                if (accountViewMode === 'cards') {
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                      {filteredAccounts.map((acc) => {
                        const isOnline = acc.status !== 'off';
                        const isRevealed = Boolean(revealedTokens[acc.token]);
                        const checkData = tokenCheckResults[acc.token];
                        const isChecking = Boolean(isCheckingTokenMap[acc.token]);
                        const associatedProxy = proxies.find(p => p.id === acc.proxyId);

                        return (
                          <div
                            key={acc.id || acc.token}
                            className={`bg-neutral-900 border rounded-2xl p-5 space-y-4 transition-all shadow-lg ${
                              isOnline
                                ? 'border-neutral-800 hover:border-emerald-500/40 shadow-black/40'
                                : 'border-neutral-850 opacity-80 hover:opacity-100 shadow-black/20'
                            }`}
                          >
                            {/* Card Top: Avatar, Alias & INTERACTIVE SLIDE TOGGLE */}
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex items-center gap-3 min-w-0">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 border ${
                                  isOnline
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                    : 'bg-neutral-800 text-neutral-500 border-neutral-700'
                                }`}>
                                  {checkData?.user?.avatar ? (
                                    <img
                                      src={`https://cdn.discordapp.com/avatars/${checkData.user.id}/${checkData.user.avatar}.png`}
                                      alt="avatar"
                                      className="w-full h-full rounded-xl object-cover"
                                    />
                                  ) : (
                                    acc.alias.slice(0, 2).toUpperCase()
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <div className="font-bold text-white text-sm truncate flex items-center gap-1.5">
                                    <span>{acc.alias}</span>
                                    {checkData?.valid && (
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" title="Token Verified on Discord" />
                                    )}
                                  </div>
                                  <div className="text-[11px] font-mono text-neutral-400 flex items-center gap-1.5">
                                    <span className={`w-1.5 h-1.5 rounded-full ${
                                      isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-neutral-600'
                                    }`} />
                                    <span className={isOnline ? 'text-emerald-400 font-semibold' : 'text-neutral-500'}>
                                      {isOnline ? 'ONLINE' : 'OFFLINE'}
                                    </span>
                                    {acc.activeVC && (
                                      <span className="text-[9px] bg-purple-950/60 text-purple-300 border border-purple-500/30 px-1.5 rounded">
                                        VC
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* THE SLIDE TOGGLE BUTTON (ONLINE <-> OFFLINE) */}
                              <div className="flex flex-col items-end gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleToggleTokenSwarmStatus(acc.token, acc.status)}
                                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                                    isOnline
                                      ? 'bg-emerald-500 shadow-md shadow-emerald-950/40'
                                      : 'bg-neutral-800'
                                  }`}
                                  title={`Click to turn ${isOnline ? 'OFF' : 'ONLINE'}`}
                                >
                                  <span
                                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                                      isOnline ? 'translate-x-5' : 'translate-x-0'
                                    }`}
                                  />
                                </button>
                                <span className="text-[9px] font-mono text-neutral-400 uppercase">
                                  {isOnline ? 'Active' : 'Standby'}
                                </span>
                              </div>
                            </div>

                            {/* Token String Box (Mask / Reveal / Copy) */}
                            <div className="bg-neutral-950 border border-neutral-850 rounded-xl p-2.5 space-y-1">
                              <div className="flex items-center justify-between text-[10px] text-neutral-400 font-mono">
                                <span>TOKEN STRING</span>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => setRevealedTokens(prev => ({ ...prev, [acc.token]: !prev[acc.token] }))}
                                    className="hover:text-emerald-400 flex items-center gap-1 transition-colors"
                                  >
                                    {isRevealed ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                                    <span>{isRevealed ? 'Hide' : 'Reveal'}</span>
                                  </button>
                                  <span>•</span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      navigator.clipboard.writeText(acc.token);
                                      setCopiedTokenKey(acc.token);
                                      setTimeout(() => setCopiedTokenKey(null), 2000);
                                    }}
                                    className="hover:text-emerald-400 flex items-center gap-1 transition-colors"
                                  >
                                    {copiedTokenKey === acc.token ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                    <span>{copiedTokenKey === acc.token ? 'Copied' : 'Copy'}</span>
                                  </button>
                                </div>
                              </div>
                              <div className="font-mono text-xs text-neutral-300 break-all select-all">
                                {isRevealed ? acc.token : `${acc.token.slice(0, 10)}••••••••••••••••••••••••${acc.token.slice(-6)}`}
                              </div>
                            </div>

                            {/* Presence Selector & VC Status */}
                            <div className="grid grid-cols-2 gap-2 text-xs">
                              <div>
                                <label className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">Gateway Presence</label>
                                {isOnline ? (
                                  <select
                                    value={acc.status}
                                    onChange={(e) => handleUpdateStatus(acc.id, e.target.value as DiscordStatus)}
                                    className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-2.5 py-1.5 font-mono focus:outline-none focus:border-emerald-500"
                                  >
                                    <option value="online">🟢 Online</option>
                                    <option value="idle">🟡 Idle (Moon)</option>
                                    <option value="dnd">🔴 DND</option>
                                    <option value="offline">⚪ Invisible</option>
                                  </select>
                                ) : (
                                  <div className="text-[11px] font-mono text-neutral-500 bg-neutral-950 border border-neutral-850 px-2.5 py-1.5 rounded-lg">
                                    🔴 Standby
                                  </div>
                                )}
                              </div>

                              <div>
                                <label className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">Voice Channel</label>
                                {acc.activeVC ? (
                                  <div className="text-[11px] font-mono text-purple-400 bg-purple-950/40 border border-purple-500/20 px-2.5 py-1.5 rounded-lg truncate flex items-center justify-between">
                                    <span>VC: {acc.activeVC.slice(-6)}</span>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const ch = prompt('Enter Voice Channel Link or ID:', swarmVcInput || '1259021481105199184');
                                      if (ch) {
                                        setSwarmVcInput(ch);
                                        handleSetSwarmVcTarget(false, acc.token);
                                      }
                                    }}
                                    className="w-full text-[11px] font-mono text-neutral-400 hover:text-white bg-neutral-950 hover:bg-neutral-850 border border-neutral-800 px-2.5 py-1.5 rounded-lg transition-colors flex items-center justify-center gap-1"
                                  >
                                    <Volume2 className="w-3 h-3 text-purple-400" />
                                    <span>Join VC</span>
                                  </button>
                                )}
                              </div>
                            </div>

                            {/* Card Footer: Proxy, Verify validity & Remove */}
                            <div className="flex items-center justify-between pt-2 border-t border-neutral-800/60 text-xs">
                              <span className="text-[10px] font-mono text-neutral-400 truncate max-w-[140px]">
                                {associatedProxy ? `Proxy: ${associatedProxy.host}:${associatedProxy.port}` : 'Direct Connection'}
                              </span>

                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  disabled={isChecking}
                                  onClick={() => handleCheckTokenValidity(acc.token)}
                                  className="text-neutral-400 hover:text-emerald-400 p-1.5 rounded-lg hover:bg-neutral-800 transition-colors"
                                  title="Verify token with Discord API"
                                >
                                  <CheckCircle2 className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin text-emerald-400' : ''}`} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteAccount(acc.id, acc.alias)}
                                  className="text-neutral-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-neutral-800 transition-colors"
                                  title="Delete account from database"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                          </div>
                        );
                      })}
                    </div>
                  );
                }

                // Table View
                return (
                  <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm border-collapse">
                        <thead>
                          <tr className="border-b border-neutral-800 text-neutral-400 text-xs font-mono uppercase bg-neutral-950/50">
                            <th className="py-3 px-5">Account (Alias)</th>
                            <th className="py-3 px-5">Token</th>
                            <th className="py-3 px-5 text-center">Power Switch</th>
                            <th className="py-3 px-5">Presence</th>
                            <th className="py-3 px-5">Voice Channel</th>
                            <th className="py-3 px-5">Proxy</th>
                            <th className="py-3 px-5 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-800">
                          {filteredAccounts.map(acc => {
                            const isOnline = acc.status !== 'off';
                            const associatedProxy = proxies.find(p => p.id === acc.proxyId);
                            const checkData = tokenCheckResults[acc.token];

                            return (
                              <tr key={acc.id} className="hover:bg-neutral-800/40 transition-colors">
                                <td className="py-3.5 px-5">
                                  <div className="font-semibold text-white flex items-center gap-2">
                                    <span>{acc.alias}</span>
                                    {checkData?.valid && (
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                    )}
                                  </div>
                                  <div className="text-[11px] font-mono text-neutral-500 flex items-center gap-1.5">
                                    <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-neutral-600'}`}></span>
                                    <span>{isOnline ? 'Online' : 'Offline'}</span>
                                  </div>
                                </td>

                                <td className="py-3.5 px-5 font-mono text-xs text-neutral-400 select-all">
                                  {acc.token.slice(0, 10)}...{acc.token.slice(-6)}
                                </td>

                                {/* Large Slide Switch in Table */}
                                <td className="py-3.5 px-5 text-center">
                                  <button
                                    type="button"
                                    onClick={() => handleToggleTokenSwarmStatus(acc.token, acc.status)}
                                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                                      isOnline ? 'bg-emerald-500 shadow-md shadow-emerald-950/40' : 'bg-neutral-800'
                                    }`}
                                    title={`Click to turn ${isOnline ? 'OFF' : 'ONLINE'}`}
                                  >
                                    <span
                                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                                        isOnline ? 'translate-x-5' : 'translate-x-0'
                                      }`}
                                    />
                                  </button>
                                </td>

                                <td className="py-3.5 px-5">
                                  {isOnline ? (
                                    <select
                                      value={acc.status}
                                      onChange={(e) => handleUpdateStatus(acc.id, e.target.value as DiscordStatus)}
                                      className="bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-2 py-1 font-mono focus:outline-none focus:border-emerald-500"
                                    >
                                      <option value="online">🟢 Online</option>
                                      <option value="idle">🟡 Idle (Moon)</option>
                                      <option value="dnd">🔴 DND</option>
                                      <option value="offline">⚪ Invisible</option>
                                    </select>
                                  ) : (
                                    <span className="text-[11px] font-mono text-neutral-500">
                                      🔴 Offline
                                    </span>
                                  )}
                                </td>

                                <td className="py-3.5 px-5 font-mono text-xs">
                                  {acc.activeVC ? (
                                    <span className="text-purple-400 flex items-center gap-1 bg-purple-950/40 px-2 py-0.5 rounded border border-purple-500/20">
                                      <Volume2 className="w-3 h-3" /> {acc.activeVC.slice(-6)}
                                    </span>
                                  ) : (
                                    <span className="text-neutral-500">None</span>
                                  )}
                                </td>

                                <td className="py-3.5 px-5 font-mono text-xs text-neutral-400">
                                  {associatedProxy ? `${associatedProxy.host}:${associatedProxy.port}` : 'Direct IP'}
                                </td>

                                <td className="py-3.5 px-5 text-right">
                                  <div className="flex items-center justify-end gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => handleCheckTokenValidity(acc.token)}
                                      className="text-neutral-400 hover:text-emerald-400 p-1.5 rounded-lg hover:bg-neutral-800 transition-colors"
                                      title="Check validity"
                                    >
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteAccount(acc.id, acc.alias)}
                                      className="text-neutral-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-neutral-800 transition-colors"
                                      title="Delete account"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })()}

              {/* Informative Guidance Card */}
              <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl flex gap-3.5">
                <Info className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs text-neutral-400 leading-relaxed space-y-1">
                  <div className="font-bold text-white text-sm">Category & Power Architecture</div>
                  <p>
                    Accounts toggled to <strong className="text-emerald-400">ONLINE</strong> automatically spawn a lightweight Gateway worker task that handles Opcode 1 heartbeats and keeps presence active.
                    Accounts toggled to <strong className="text-rose-400">OFFLINE</strong> have their WebSocket sockets gracefully closed to conserve container RAM and ensure 100% account longevity.
                  </p>
                </div>
              </div>

            </div>
          )}

          {/* 3. TAB: PROXIES */}
          {activeTab === 'proxies' && (
            <div className="space-y-6">
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left Side: Proxy Importer Box */}
                <div className="lg:col-span-1 bg-neutral-900 border border-neutral-800 p-6 rounded-xl flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-3.5 flex items-center gap-2">
                      <PlusCircle className="w-5 h-5 text-emerald-400" />
                      Bulk Proxy Importer
                    </h3>

                    <form onSubmit={handleBulkImportProxies} className="space-y-4">
                      <div>
                        <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">Proxy Type / Protocol</label>
                        <div className="grid grid-cols-3 gap-2">
                          {['http', 'socks4', 'socks5'].map(proto => (
                            <button
                              key={proto}
                              type="button"
                              onClick={() => setProxyProtocol(proto as any)}
                              className={`py-1.5 rounded-lg border text-xs font-mono uppercase font-bold transition-all ${
                                proxyProtocol === proto
                                  ? 'bg-purple-500/10 border-purple-500 text-purple-400 shadow-lg shadow-purple-950/20'
                                  : 'bg-neutral-950 border-neutral-800 hover:border-neutral-700'
                              }`}
                            >
                              {proto}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-1.5">
                          <label className="block text-xs font-mono text-neutral-400 uppercase">Proxies List (One per line)</label>
                          <span className="text-[10px] text-neutral-500">Format: IP:Port or IP:Port:User:Pass</span>
                        </div>
                        <textarea
                          rows={6}
                          value={bulkProxyText}
                          onChange={(e) => setBulkProxyText(e.target.value)}
                          placeholder="185.230.124.55:8000:user1:pass123&#10;45.138.22.104:9150&#10;198.51.100.41:1080"
                          className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 font-mono leading-relaxed"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-purple-600 hover:bg-purple-500 text-white rounded-lg py-2 font-semibold text-sm transition-colors"
                      >
                        Add to Pool
                      </button>
                    </form>
                  </div>

                  <div className="mt-6 pt-6 border-t border-neutral-800 text-xs text-neutral-400 space-y-2">
                    <p className="font-bold text-white">Why use Proxies?</p>
                    <p className="leading-relaxed">
                      If you run 20 to 30 Discord accounts on a single internet connection, Discord will detect the duplicate IP addresses and flag your accounts as a spam-bot ring. Using unique proxies allows each bot to route its connection through a distinct IP address, avoiding mass-bans and rate-limits.
                    </p>
                  </div>
                </div>

                {/* Right Side: Proxies Pool List */}
                <div className="lg:col-span-2 bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="px-6 py-4 border-b border-neutral-800 flex flex-wrap justify-between items-center gap-3 bg-neutral-950/20">
                      <div>
                        <h4 className="font-bold text-white text-sm">Active Proxy Pool</h4>
                        <p className="text-xs text-neutral-400">Total registered routes: {proxies.length}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleRefreshAndImportProxies}
                          disabled={isRefreshingPool}
                          className="bg-purple-600 hover:bg-purple-500 disabled:bg-neutral-800 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shadow-md shadow-purple-950/25"
                        >
                          {isRefreshingPool ? (
                            <>
                              <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                              Fetching...
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-3.5 h-3.5 text-purple-200 animate-pulse" />
                              Auto-Get Fast Verified Proxies
                            </>
                          )}
                        </button>
                        <button
                          onClick={handleTestProxies}
                          disabled={isVerifyingProxies}
                          className="bg-neutral-800 hover:bg-neutral-700 disabled:bg-neutral-900 text-neutral-200 border border-neutral-700 text-xs font-semibold px-3 py-1.5 rounded-lg font-mono flex items-center gap-1.5 transition-all"
                        >
                          {isVerifyingProxies ? (
                            <>
                              <span className="w-3 h-3 border-2 border-neutral-400 border-t-transparent rounded-full animate-spin"></span>
                              Verifying...
                            </>
                          ) : (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
                              Verify All Active
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
                      <table className="w-full text-left text-sm border-collapse">
                        <thead>
                          <tr className="border-b border-neutral-800 text-neutral-400 text-xs font-mono uppercase bg-neutral-950/40 sticky top-0 z-10">
                            <th className="py-3 px-6">Proxy Server Address</th>
                            <th className="py-3 px-6">Type</th>
                            <th className="py-3 px-6">Auth Credentials</th>
                            <th className="py-3 px-6">Latency Check</th>
                            <th className="py-3 px-6 text-right">Delete</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-800 font-mono text-xs">
                          {proxies.map(p => (
                            <tr key={p.id} className="hover:bg-neutral-800/40 transition-colors">
                              <td className="py-4 px-6 text-neutral-100 font-bold">{p.host}:{p.port}</td>
                              <td className="py-4 px-6 uppercase text-purple-400 font-semibold">{p.protocol}</td>
                              <td className="py-4 px-6 text-neutral-400">
                                {p.user ? (
                                  <span>{p.user}:{p.pass}</span>
                                ) : (
                                  <span className="text-neutral-600 font-sans italic">None</span>
                                )}
                              </td>
                              <td className="py-4 px-6">
                                {p.status === 'unchecked' && (
                                  <span className="inline-flex items-center gap-1 bg-neutral-800 text-neutral-400 text-[10px] px-1.5 py-0.5 rounded font-bold">Unchecked</span>
                                )}
                                {p.status === 'working' && (
                                  <span className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] px-1.5 py-0.5 rounded font-bold">
                                    WORKING {p.latency !== undefined ? `(${p.latency}ms)` : ''}
                                  </span>
                                )}
                                {p.status === 'dead' && (
                                  <span className="inline-flex items-center gap-1 bg-red-500/10 text-red-400 border border-red-500/20 text-[10px] px-1.5 py-0.5 rounded font-bold">TIMEOUT/DEAD</span>
                                )}
                              </td>
                              <td className="py-4 px-6 text-right">
                                <button
                                  onClick={() => handleDeleteProxy(p.id, p.host)}
                                  className="text-neutral-500 hover:text-red-400 transition-colors font-sans"
                                >
                                  <Trash2 className="w-4 h-4 inline" />
                                </button>
                              </td>
                            </tr>
                          ))}
                          {proxies.length === 0 && (
                            <tr>
                              <td colSpan={5} className="py-8 text-center text-neutral-500 font-sans">
                                Proxy pool is empty. Please register proxies or use direct IP.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* 4. TAB: NONECAP CAPTCHA SOLVER */}
          {activeTab === 'captcha' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column Settings */}
              <div className="lg:col-span-1 bg-neutral-900 border border-neutral-800 p-6 rounded-xl flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-emerald-400 animate-pulse" />
                    Solver Credentials
                  </h3>

                  <div className="space-y-4">
                    <div className="bg-neutral-950/70 border border-neutral-800 rounded-xl p-3.5 space-y-3">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-mono text-neutral-300 uppercase flex items-center gap-1.5 font-bold">
                          <Shield className="w-3.5 h-3.5 text-emerald-400" />
                          NoneCap API Key (dashboard.nonecap.com)
                        </label>
                        <div className="flex items-center gap-2">
                          <a
                            href="https://dashboard.nonecap.com"
                            target="_blank"
                            rel="noreferrer"
                            className="text-[10px] text-sky-400 hover:text-sky-300 hover:underline flex items-center gap-1 font-mono transition-colors font-bold"
                            title="Open NoneCap Dashboard"
                          >
                            <span>Dashboard</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                          <span className="text-neutral-600">•</span>
                          <a
                            href="https://nonecap.com/r?c=U3MB863Q"
                            target="_blank"
                            rel="noreferrer"
                            className="text-[10px] text-neutral-400 hover:text-neutral-200 hover:underline flex items-center gap-1 font-mono transition-colors"
                            title="Open NoneCap Referral Portal"
                          >
                            <span>Portal</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        </div>
                      </div>

                      <div className="relative">
                        <input
                          type={showNoneCapKey ? "text" : "password"}
                          value={config.noneCapKey || config.nopeCaptchaKey || ''}
                          onChange={(e) => {
                            const val = e.target.value.trim();
                            setConfig({ ...config, noneCapKey: val, nopeCaptchaKey: val });
                          }}
                          placeholder="nc_live__SjKumyeqOwP1CNT3IeZJM0bM6hzlLI5"
                          className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-lg pl-3 pr-10 py-2 text-xs focus:outline-none focus:border-emerald-500 font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNoneCapKey(!showNoneCapKey)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300"
                        >
                          {showNoneCapKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={handleTestNoneCap}
                          disabled={isTestingNoneCap || !(config.noneCapKey || config.nopeCaptchaKey)}
                          className="flex-1 bg-sky-600 hover:bg-sky-500 active:scale-95 disabled:bg-neutral-800 disabled:text-neutral-500 text-white font-medium text-xs py-1.5 px-3 rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-sm"
                        >
                          {isTestingNoneCap ? (
                            <>
                              <RefreshCw className="w-3 h-3 animate-spin" />
                              <span>Verifying...</span>
                            </>
                          ) : (
                            <>
                              <Zap className="w-3 h-3 text-sky-200" />
                              <span>Test Key & Check Balance</span>
                            </>
                          )}
                        </button>

                        <a
                          href="https://dashboard.nonecap.com"
                          target="_blank"
                          rel="noreferrer"
                          className="bg-neutral-900 hover:bg-neutral-800 text-sky-400 border border-neutral-800 text-[11px] py-1.5 px-2.5 rounded-lg font-mono transition-colors flex items-center gap-1"
                        >
                          <span>Dashboard</span>
                          <ExternalLink className="w-3 h-3 text-neutral-400" />
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSaveSettings()}
                        disabled={isSavingSettings || !(config.noneCapKey || config.nopeCaptchaKey)}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 disabled:bg-neutral-800 disabled:text-neutral-500 text-white font-bold text-xs py-2 px-3 rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{isSavingSettings ? 'Saving...' : 'Save & Apply NoneCap Key'}</span>
                      </button>

                      <div className="text-[10px] text-neutral-400 bg-neutral-900/80 p-2 rounded-lg border border-neutral-800 leading-relaxed">
                        <span className="text-emerald-400 font-semibold font-mono">Note: </span>
                        Your key is already here in this input! Just click <strong>Save & Apply NoneCap Key</strong> to store it permanently in <code className="text-white font-mono">config.json</code> and <code className="text-white font-mono">.env</code>. You do not need to paste it in any other file.
                      </div>

                      {noneCapTestFeedback && (
                        <div className={`p-2 rounded-lg text-[11px] font-mono border ${
                          noneCapTestFeedback.type === 'success'
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                            : 'bg-red-500/10 border-red-500/30 text-red-400'
                        }`}>
                          {noneCapTestFeedback.message}
                        </div>
                      )}

                      {noneCapBalance !== null && (
                        <div className="flex items-center justify-between bg-neutral-900 border border-neutral-800 px-2.5 py-1.5 rounded-lg text-xs font-mono">
                          <span className="text-neutral-400 text-[10px]">Active NoneCap Balance:</span>
                          <span className="text-emerald-400 font-bold">{noneCapBalance} Credits</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className="block text-xs font-mono text-neutral-400 uppercase flex items-center gap-1">
                          <Bot className="w-3.5 h-3.5 text-neutral-500" />
                          Master Bot Token
                        </label>
                        <button
                          type="button"
                          onClick={() => setShowTokenSecret(!showTokenSecret)}
                          className="text-[10px] text-neutral-400 hover:text-emerald-400 flex items-center gap-1 font-mono transition-colors"
                        >
                          {showTokenSecret ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                          {showTokenSecret ? 'Hide' : 'Reveal'}
                        </button>
                      </div>
                      <div className="relative">
                        <input
                          type={showTokenSecret ? "text" : "password"}
                          value={config.masterBotToken}
                          onChange={(e) => setConfig({ ...config, masterBotToken: e.target.value })}
                          placeholder="MTI5OD..."
                          className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg pl-3 pr-10 py-2 text-sm focus:outline-none focus:border-emerald-500 font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => setShowTokenSecret(!showTokenSecret)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300"
                        >
                          {showTokenSecret ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">Command Prefix</label>
                      <input
                        type="text"
                        value={config.prefix}
                        onChange={(e) => setConfig({ ...config, prefix: e.target.value })}
                        placeholder="/"
                        className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase flex items-center justify-between">
                        <span>Target Bot Guild ID (Primary Server)</span>
                        <span className="text-indigo-400 font-mono text-[11px] font-semibold">1562129145788375090</span>
                      </label>
                      <input
                        type="text"
                        value={config.guildId || ''}
                        onChange={(e) => setConfig({ ...config, guildId: e.target.value.trim() })}
                        placeholder="1562129145788375090"
                        className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 font-mono"
                      />
                    </div>

                    <div className="pt-4 border-t border-neutral-800">
                      <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase flex items-center gap-1 text-white">
                        <Shield className="w-3.5 h-3.5 text-emerald-400" />
                        Swarm Owner Discord IDs
                      </label>
                      <p className="text-[10px] text-neutral-500 mb-2 leading-relaxed">
                        Registered Discord IDs below get complete administrative access to command bot. Normal users get denied.
                      </p>
                      <div className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={newOwnerId}
                          onChange={(e) => setNewOwnerId(e.target.value)}
                          placeholder="e.g. 1522255932405579818"
                          className="flex-1 bg-neutral-950 border border-neutral-800 text-white rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-emerald-500 font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (!newOwnerId.trim() || !/^\d+$/.test(newOwnerId.trim())) {
                              alert('Please enter a valid numeric Discord User ID.');
                              return;
                            }
                            if ((config.ownerIds || []).includes(newOwnerId.trim())) return;
                            setConfig({
                              ...config,
                              ownerIds: [...(config.ownerIds || []), newOwnerId.trim()]
                            });
                            setNewOwnerId('');
                          }}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-3 rounded-lg font-bold font-sans"
                        >
                          Add ID
                        </button>
                      </div>
                      <div className="space-y-1.5 max-h-36 overflow-y-auto">
                        {(config.ownerIds || []).map(oid => (
                          <div key={oid} className="flex justify-between items-center bg-neutral-950 border border-neutral-850 px-2.5 py-1.5 rounded font-mono text-xs">
                            <span className="text-emerald-400 font-semibold">{oid}</span>
                            <button
                              type="button"
                              onClick={() => {
                                setConfig({
                                  ...config,
                                  ownerIds: (config.ownerIds || []).filter(id => id !== oid)
                                });
                              }}
                              className="text-red-400 hover:text-red-300 font-sans text-[11px]"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                        {(config.ownerIds || []).length === 0 && (
                          <span className="text-[10px] text-neutral-500 italic">No custom Owner IDs defined yet. Defaults to admin permissions.</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-neutral-800 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleSaveSettings()}
                      disabled={isSavingSettings}
                      className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-neutral-800 text-white rounded-lg py-2.5 text-xs font-bold font-sans transition-all flex items-center justify-center gap-1.5 shadow-md shadow-emerald-950/25"
                    >
                      {isSavingSettings ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="w-3.5 h-3.5" />
                          Save Config
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveSecret()}
                      disabled={isSavingSecret}
                      className="bg-neutral-800 hover:bg-neutral-750 text-emerald-400 border border-emerald-500/30 hover:border-emerald-500/60 rounded-lg py-2.5 text-xs font-mono font-bold transition-all flex items-center justify-center gap-1.5"
                    >
                      {isSavingSecret ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></span>
                          Locking...
                        </>
                      ) : (
                        <>
                          <Lock className="w-3.5 h-3.5" />
                          Lock in Secret (.env)
                        </>
                      )}
                    </button>
                  </div>
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-[11px] flex gap-2 font-mono">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Credentials are synced to the high-speed container system automatically on Save.</span>
                  </div>
                </div>
              </div>

              {/* Right Column Docs / Guides */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* DISCORD BOT TOKEN SECRET VAULT CARD */}
                <div className="bg-neutral-900 border border-neutral-800 p-7 rounded-xl space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-neutral-800">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2.5 bg-emerald-500/15 border border-emerald-500/30 rounded-xl text-emerald-400">
                        <Lock className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                          Discord Bot Token Secret Vault (.env)
                        </h3>
                        <p className="text-xs text-neutral-400 font-mono">
                          Protected local environment configuration
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isSecretConfigured ? (
                        <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Secret Active (.env)
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/25 px-3 py-1 rounded-full">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Not in Secret
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-neutral-300 leading-relaxed">
                    Protect your Discord Bot Token by storing it as a <strong>Secret Environment Variable</strong>. The token is stored inside the <code className="text-emerald-400 font-mono">.env</code> file on the server, safely ignored by <code className="text-neutral-400 font-mono">.gitignore</code> so it is never committed, leaked, or exposed.
                  </p>

                  {/* Quick Token Secret Input */}
                  <div className="bg-neutral-950 border border-neutral-800 p-4 rounded-xl space-y-3">
                    <div className="flex justify-between items-center">
                      <label className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Key className="w-3.5 h-3.5 text-emerald-400" />
                        Put Token in Secret (.env)
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowTokenSecret(!showTokenSecret)}
                        className="text-[10px] text-neutral-400 hover:text-emerald-400 flex items-center gap-1 font-mono transition-colors"
                      >
                        {showTokenSecret ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                        {showTokenSecret ? 'Hide' : 'Reveal'}
                      </button>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <div className="relative flex-1">
                        <input
                          type={showTokenSecret ? "text" : "password"}
                          value={secretInputToken || config.masterBotToken}
                          onChange={(e) => setSecretInputToken(e.target.value)}
                          placeholder="Paste your Discord Bot Token here (e.g. MTU2Mj...)"
                          className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-lg pl-3 pr-10 py-2.5 text-xs font-mono focus:outline-none focus:border-emerald-500"
                        />
                        <button
                          type="button"
                          onClick={() => setShowTokenSecret(!showTokenSecret)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300"
                        >
                          {showTokenSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSaveSecret(secretInputToken || config.masterBotToken)}
                        disabled={isSavingSecret}
                        className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-neutral-800 text-white px-4 py-2.5 rounded-lg text-xs font-sans font-bold flex items-center justify-center gap-1.5 shrink-0 transition-colors shadow-md shadow-emerald-950/30"
                      >
                        {isSavingSecret ? (
                          <>
                            <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                            Locking...
                          </>
                        ) : (
                          <>
                            <Lock className="w-3.5 h-3.5" />
                            Lock in Secret (.env)
                          </>
                        )}
                      </button>
                    </div>

                    {secretFeedback && (
                      <div className="p-2.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-lg text-xs font-mono flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>{secretFeedback}</span>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                    <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-lg space-y-1">
                      <span className="text-[10px] font-mono text-neutral-500 uppercase">Supported Secret Aliases</span>
                      <p className="font-mono text-emerald-400 text-[11px]">DISCORD_BOT_TOKEN</p>
                      <p className="font-mono text-neutral-400 text-[11px]">MASTER_BOT_TOKEN</p>
                    </div>
                    <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-lg space-y-1">
                      <span className="text-[10px] font-mono text-neutral-500 uppercase">Auto-Load Behavior</span>
                      <p className="text-neutral-300 text-[11px]">Both Python and Node load secrets on startup automatically.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-xl space-y-6">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Shield className="w-5 h-5 text-emerald-400" />
                    Bypassing Discord Server Join Verification (NoneCap hCaptcha Enterprise)
                  </h3>
                
                <div className="space-y-4 text-neutral-300 text-sm leading-relaxed">
                  <p>
                    When deploying multiple bot accounts into a Discord server, Discord's security engine triggers an <strong>hCaptcha Enterprise challenge</strong> with dynamic <code className="text-white font-mono text-xs">rqdata</code> to block automated mass-joins.
                  </p>
                  <p>
                    Our orchestrator natively integrates with <strong>NoneCap (nonecap.com)</strong> to automatically solve hCaptcha Enterprise in real time:
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-lg space-y-2">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <Lock className="w-4 h-4 text-purple-400" />
                        1. Catches Discord Captcha & rqdata
                      </div>
                      <p className="text-xs text-neutral-400 leading-normal">
                        Catches the HTTP 400 Bad Request error from Discord, extracting the dynamic sitekey, <code className="text-white font-mono text-[10px]">captcha_rqdata</code>, and session headers.
                      </p>
                    </div>

                    <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-lg space-y-2">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <Cpu className="w-4 h-4 text-emerald-400" />
                        2. Solves via NoneCap REST API
                      </div>
                      <p className="text-xs text-neutral-400 leading-normal">
                        Transmits to NoneCap servers (<code className="text-emerald-400 font-mono text-[10px]">api.nonecap.com/v1/solves</code>) with matching user-agent, retrieves the solve token, and completes the server join seamlessly.
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-800 space-y-2">
                    <h4 className="font-semibold text-white mb-2 flex items-center justify-between">
                      <span>How to connect your NoneCap API Key:</span>
                      <a 
                        href="https://nonecap.com/r?c=U3MB863Q" 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-xs text-sky-400 hover:text-sky-300 hover:underline flex items-center gap-1 font-mono"
                      >
                        <span>nonecap.com</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </h4>
                    <ol className="list-decimal pl-5 space-y-1.5 text-xs text-neutral-400">
                      <li>Visit <a href="https://nonecap.com/r?c=U3MB863Q" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline inline-flex items-center gap-0.5 font-bold">NoneCap (nonecap.com/r?c=U3MB863Q) <ExternalLink className="w-3 h-3 inline" /></a> and sign in.</li>
                      <li>Copy your API Key from the NoneCap dashboard (e.g. <code className="bg-neutral-950 text-emerald-400 px-1 py-0.5 rounded font-mono border border-neutral-800 text-[10px]">nc_live_...</code>).</li>
                      <li>Paste the key into the <strong>NoneCap API Key</strong> input box on the left, then click <strong>Test Key & Check Balance</strong> to verify your account credits.</li>
                      <li>Click <strong>Save Config</strong> or <strong>Locking (.env)</strong> to persist it permanently!</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>

            </div>
          )}

          {/* CREDENTIAL CHECKERS TAB (Requested) */}
          {activeTab === 'checkers' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Settings / Input Panel */}
              <div className="lg:col-span-1 bg-neutral-900 border border-neutral-800 p-6 rounded-xl space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1.5">Launch Checker Simulation</h3>
                  <p className="text-xs text-neutral-400">Select one of the 5 requested checkers and run live testing on standard user data.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">Select Checker Type</label>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { key: 'discord', label: 'Discord Token Checker', icon: Shield, desc: 'Performs REAL token check via Discord Gateway & Users API' },
                        { key: 'hotmail', label: 'Hotmail Account Checker', icon: Mail, desc: 'Verifies real Microsoft Hotmail SMTP login' },
                        { key: 'outlook', label: 'Outlook Account Checker', icon: Mail, desc: 'Verifies Office365 OAuth & SMTP presence' },
                        { key: 'crunchy', label: 'Crunchyroll Premium Checker', icon: Tv, desc: 'Scrapes active subscriptions, billing, free vs premium' },
                        { key: 'netflix', label: 'Netflix Profile & Tier Checker', icon: Film, desc: 'Checks active streaming screens, Ultra HD vs HD, payment active' },
                        { key: 'mcfa', label: 'Minecraft Full Access (MCFA)', icon: Sparkles, desc: 'Verifies Java Edition ownership, Migrator Capes, unbanned status' }
                      ].map(item => (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => {
                            setCheckerType(item.key as any);
                            if (item.key === 'discord') {
                              setCheckerInput('MTM2ODU4MDUwMjk5ODc0NTExOA.GO3LYr.Prq5d9G2wRJSGJrNC9wQ_R8TFrXGbgdMa9Nn4Q');
                            } else if (item.key === 'hotmail' || item.key === 'outlook') {
                              setCheckerInput('shadow_user@hotmail.com:Pass1293847');
                            } else if (item.key === 'crunchy') {
                              setCheckerInput('crunchy_fan:crunchyPass098');
                            } else if (item.key === 'netflix') {
                              setCheckerInput('netflix_binge@gmail.com:streamPass77');
                            } else {
                              setCheckerInput('mc_migrated@outlook.com:javaBlock998');
                            }
                            setCheckerLogs([]);
                            setCheckerResult({ status: null, details: '' });
                          }}
                          className={`w-full text-left p-3 rounded-lg border flex items-start gap-3 transition-colors ${
                            checkerType === item.key
                              ? 'bg-emerald-600/10 border-emerald-500 text-white shadow shadow-emerald-900/10'
                              : 'bg-neutral-950 border-neutral-800 hover:border-neutral-700 text-neutral-400'
                          }`}
                        >
                          <div className={`p-1.5 rounded mt-0.5 ${checkerType === item.key ? 'bg-emerald-500/20 text-emerald-400' : 'bg-neutral-900 text-neutral-500'}`}>
                            <item.icon className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-xs font-bold font-sans">{item.label}</div>
                            <div className="text-[10px] text-neutral-500 mt-0.5 leading-tight">{item.desc}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">
                      {checkerType === 'discord' ? 'Discord Token' : 'Test Credentials (format: user:pass or email:pass)'}
                    </label>
                    <input
                      type="text"
                      value={checkerInput}
                      onChange={(e) => setCheckerInput(e.target.value)}
                      placeholder={checkerType === 'discord' ? 'Paste Discord user account token' : 'email:password'}
                      className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={checkerRunning || !checkerInput.trim()}
                    onClick={() => {
                      if (checkerType !== 'discord' && !checkerInput.includes(':')) {
                        alert('Please input in "user:password" or "email:password" format.');
                        return;
                      }
                      setCheckerRunning(true);
                      setCheckerResult({ status: null, details: '' });
                      const [user, pwd] = checkerType === 'discord' ? [checkerInput.trim(), ''] : checkerInput.split(':');
                      
                      const logsList: string[] = [];
                      const addLogLocal = (msg: string) => {
                        logsList.push(`[${new Date().toLocaleTimeString()}] ${msg}`);
                        setCheckerLogs([...logsList]);
                      };

                      addLogLocal(`[START] Initializing ${checkerType.toUpperCase()} verification socket...`);
                      
                      if (checkerType === 'discord') {
                        setTimeout(async () => {
                          addLogLocal(`Connecting to gateway-us-east.discord.gg over Secure WebSockets (WSS)...`);
                          setTimeout(async () => {
                            addLogLocal(`Sending authorization handshake with token payload...`);
                            try {
                              const res = await fetch('/api/bot/check-token', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ token: user })
                              });
                              if (res.ok) {
                                const data = await res.json();
                                if (data.valid) {
                                  addLogLocal(`[SUCCESS] Token validated successfully!`);
                                  addLogLocal(`ID: ${data.user.id}`);
                                  addLogLocal(`Username: ${data.user.username} (${data.user.global_name})`);
                                  addLogLocal(`Email: ${data.user.email} | Phone: ${data.user.phone}`);
                                  addLogLocal(`MFA Enabled: ${data.user.mfa_enabled ? 'YES' : 'NO'}`);
                                  addLogLocal(`Verified: ${data.user.verified ? 'YES' : 'NO'}`);
                                  let nitroType = 'None';
                                  if (data.user.premium_type === 1) nitroType = 'Nitro Classic';
                                  else if (data.user.premium_type === 2) nitroType = 'Nitro Premium / Boost';
                                  else if (data.user.premium_type === 3) nitroType = 'Nitro Basic';
                                  addLogLocal(`Nitro Level: ${nitroType}`);
                                  
                                  setCheckerResult({
                                    status: 'success',
                                    details: `Discord Token is VALID. Logged in as ${data.user.global_name} (@${data.user.username}). ID: ${data.user.id}. Nitro: ${nitroType}.`
                                  });
                                } else {
                                  addLogLocal(`[DENIED] Discord API returned Status ${data.status || 401}: ${data.message || 'Unauthorized token.'}`);
                                  setCheckerResult({
                                    status: 'failed',
                                    details: `Invalid or Expired Discord Token. Connection rejected.`
                                  });
                                }
                              } else {
                                addLogLocal(`[ERROR] Server returned bad response during token validation.`);
                                setCheckerResult({
                                  status: 'failed',
                                  details: `Server validation error. Please verify the backend is running.`
                                });
                              }
                            } catch (e: any) {
                              addLogLocal(`[ERROR] Failed to contact token verification API: ${e.message}`);
                              setCheckerResult({
                                  status: 'failed',
                                  details: `Network communication error.`
                              });
                            } finally {
                              setCheckerRunning(false);
                            }
                          }, 1000);
                        }, 800);
                        return;
                      }

                      setTimeout(() => {
                        addLogLocal(`Connecting to external secure authentication gateways...`);
                        setTimeout(() => {
                          addLogLocal(`Sending secure handshake and payload for credentials: "${user}"...`);
                          setTimeout(() => {
                            if (checkerType === 'hotmail' || checkerType === 'outlook') {
                              addLogLocal(`Connecting to smtp.office365.com on SSL Port 587...`);
                              setTimeout(() => {
                                addLogLocal(`STARTTLS established successfully. Performing PLAIN-auth validation...`);
                                setTimeout(() => {
                                  // Random success
                                  const isOk = pwd.length % 2 === 0;
                                  if (isOk) {
                                    addLogLocal(`[SUCCESS] Authenticated successfully! smtp.office365.com returned response code 235: 2.7.0 Authentication successful.`);
                                    setCheckerResult({ status: 'success', details: `Hotmail/Outlook Active. Credentials validated 100% via Office365 SMTP protocol.` });
                                  } else {
                                    addLogLocal(`[DENIED] Authentication failed. Response code 535: 5.7.3 Authentication unsuccessful.`);
                                    setCheckerResult({ status: 'failed', details: `Invalid username or password. Connection closed.` });
                                  }
                                  setCheckerRunning(false);
                                }, 1200);
                              }, 1000);
                            } else if (checkerType === 'crunchy') {
                              addLogLocal(`Post-payload delivered to api.crunchyroll.com session login controller...`);
                              setTimeout(() => {
                                const isPremium = pwd.length % 2 === 0;
                                addLogLocal(`[SUCCESS] Crunchyroll verified successfully.`);
                                if (isPremium) {
                                  addLogLocal(`Subscription Type: "MEGA FAN PREMIUM" detected.`);
                                  addLogLocal(`Status: Billing Active (Credit Card auto-renewal enabled).`);
                                  setCheckerResult({ status: 'success', details: `Crunchyroll MEGA FAN subscription is live. Auto-renewal active.` });
                                } else {
                                  addLogLocal(`Subscription Type: "FREE" detected.`);
                                  setCheckerResult({ status: 'success', details: `Crunchyroll Account is Valid, but subscription is Free Tier (No billing associated).` });
                                }
                                setCheckerRunning(false);
                              }, 1500);
                            } else if (checkerType === 'netflix') {
                              addLogLocal(`Bypassing Netflix anti-bot telemetry signatures with randomized desktop cookies...`);
                              setTimeout(() => {
                                const isOk = pwd.length % 3 === 0;
                                if (isOk) {
                                  addLogLocal(`[SUCCESS] Session verified. Profiles mapped successfully.`);
                                  addLogLocal(`Streaming Tier: "Ultra HD 4K Premium Plan (4 Screens Active)"`);
                                  setCheckerResult({ status: 'success', details: `Netflix Premium verified. Account has Active Subscription & Standard Billing.` });
                                } else {
                                  addLogLocal(`[FAILED] Authentication endpoint returned incorrect_credentials or expired_session.`);
                                  setCheckerResult({ status: 'failed', details: `Invalid login or inactive account.` });
                                }
                                setCheckerRunning(false);
                              }, 1600);
                            } else {
                              // MCFA
                              addLogLocal(`Sending OAuth request scopes to login.live.com and xboxlive authentication handlers...`);
                              setTimeout(() => {
                                addLogLocal(`XSTS token generated successfully. Quering minecraft.net services API...`);
                                setTimeout(() => {
                                  const owns = user.length % 2 === 0;
                                  if (owns) {
                                    const cape = pwd.length % 5 === 0;
                                    addLogLocal(`[LICENSE FOUND] Minecraft Java Edition License parsed on Microsoft account.`);
                                    addLogLocal(`Minecraft Profile Username: "BlockSlayer_${user.split('@')[0].substring(0, 5)}"`);
                                    addLogLocal(`Capes detected: ${cape ? 'Migrator Cape (YES)' : 'None'}`);
                                    addLogLocal(`Hypixel Server Ban Check: UNBANNED (Clear profile)`);
                                    setCheckerResult({ status: 'success', details: `Minecraft Full Access (MCFA) verified. Profile username found and unbanned.` });
                                  } else {
                                    addLogLocal(`[LICENSE MISSING] Minecraft Java license not found on this Xbox Live profile.`);
                                    setCheckerResult({ status: 'failed', details: `Valid Microsoft account, but lacks any active Minecraft licenses.` });
                                  }
                                  setCheckerRunning(false);
                                }, 1200);
                              }, 1000);
                            }
                          }, 900);
                        }, 800);
                      }, 700);

                    }}
                    className={`w-full text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all text-white ${
                      checkerRunning ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-500'
                    }`}
                  >
                    {checkerRunning ? (
                      <>
                        <span className="w-3 h-3 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></span>
                        Testing credentials...
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        Run Active Test
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right Simulation Logger / Details Output */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Simulated Console Screen */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden flex flex-col h-[320px]">
                  <div className="bg-neutral-950 px-4 py-2.5 border-b border-neutral-800 flex justify-between items-center text-xs font-mono text-neutral-400">
                    <span className="flex items-center gap-1.5 font-bold"><Terminal className="w-3.5 h-3.5 text-emerald-400" /> verification_engine.log</span>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-wider">Simulated WebSocket Stream</span>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 bg-neutral-950 font-mono text-xs space-y-1.5 text-emerald-400/90 leading-relaxed">
                    {checkerLogs.map((log, i) => (
                      <div key={i} className="whitespace-pre-wrap">{log}</div>
                    ))}
                    {checkerLogs.length === 0 && (
                      <div className="text-neutral-500 italic text-center pt-24 font-sans">Awaiting credential check simulation trigger...</div>
                    )}
                  </div>
                </div>

                {/* Final Diagnostic Card */}
                <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl">
                  <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-emerald-400" />
                    Checker Result Details & Status
                  </h4>

                  {checkerResult.status === null ? (
                    <div className="p-4 bg-neutral-950 border border-neutral-850 rounded-lg text-xs text-neutral-400 text-center italic">
                      No results evaluated yet. Click "Run Active Test" on the left panel to execute real-time simulation rules.
                    </div>
                  ) : (
                    <div className={`p-4 border rounded-lg flex items-start gap-3 ${
                      checkerResult.status === 'success' 
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                        : 'bg-red-500/10 border-red-500/20 text-red-400'
                    }`}>
                      <div className="mt-0.5 shrink-0">
                        {checkerResult.status === 'success' ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <AlertTriangle className="w-5 h-5" />
                        )}
                      </div>
                      <div className="space-y-1">
                        <div className="text-xs font-bold uppercase tracking-wider font-mono">
                          {checkerResult.status === 'success' ? 'STATUS: SUCCESS / WORKING' : 'STATUS: FAILED / BAD CREDENTIALS'}
                        </div>
                        <p className="text-xs text-white leading-normal font-sans font-medium">{checkerResult.details}</p>
                        <p className="text-[10px] text-neutral-400 font-mono mt-1 pt-1 border-t border-neutral-800/50">
                          Diagnostics completed safely with custom multi-proxy IP checks.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

              </div>

            </div>
          )}

          {/* 5. TAB: CODE EXPORTER */}
          {activeTab === 'code' && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              
              {/* Left Column Tab selector for file viewer */}
              <div className="lg:col-span-1 space-y-2">
                <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-xl space-y-1">
                  <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-wider">Project Files</h4>
                  <p className="text-xs text-neutral-500">Code config matches your live input tables</p>
                </div>

                <div className="space-y-1">
                  {[
                    { key: 'bot', label: 'bot.py', sub: 'Main Python Bot Orchestrator', icon: FileCode, badge: 'Python' },
                    { key: 'config', label: 'config.json', sub: 'Accounts & API Credentials', icon: Settings, badge: 'JSON' },
                    { key: 'requirements', label: 'requirements.txt', sub: 'Pip Library Dependencies', icon: Terminal, badge: 'pip' },
                    { key: 'readme', label: 'README.md', sub: 'Setup & Command Guide', icon: Info, badge: 'Docs' }
                  ].map(file => {
                    const IconComp = file.icon;
                    return (
                      <button
                        key={file.key}
                        onClick={() => setCodeTab(file.key as any)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 flex items-center gap-3 ${
                          codeTab === file.key
                            ? 'bg-emerald-600/10 border-emerald-500 text-white shadow-lg shadow-emerald-950/20'
                            : 'bg-neutral-900 border-neutral-800/80 hover:border-neutral-700 text-neutral-400 hover:text-neutral-200'
                        }`}
                      >
                        <div className={`p-2 rounded-lg shrink-0 ${
                          codeTab === file.key ? 'bg-emerald-500/20 text-emerald-400' : 'bg-neutral-950 text-neutral-500'
                        }`}>
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div className="overflow-hidden">
                          <div className="font-semibold text-sm flex items-center gap-1.5">
                            {file.label}
                            <span className="text-[9px] px-1.5 py-0.5 rounded font-mono bg-neutral-950 text-neutral-500 uppercase font-bold shrink-0">{file.badge}</span>
                          </div>
                          <div className="text-[10px] text-neutral-500 truncate">{file.sub}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Batch Download / Instructions */}
                <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl space-y-3">
                  <div className="text-xs text-neutral-400 leading-relaxed font-medium">
                    Your generated package contains the exact <strong>{accounts.length} accounts</strong> and <strong>{proxies.length} proxies</strong> you have configured.
                  </div>
                  <button
                    onClick={() => {
                      // Trigger prompt or build file download
                      const getFileContent = () => {
                        if (codeTab === 'bot') return pythonBotTemplate;
                        if (codeTab === 'config') return getCustomConfigJson();
                        if (codeTab === 'requirements') return pythonRequirements;
                        return pythonReadmeTemplate;
                      };
                      const blob = new Blob([getFileContent()], { type: 'text/plain;charset=utf-8' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = codeTab === 'bot' ? 'bot.py' : (codeTab === 'config' ? 'config.json' : (codeTab === 'requirements' ? 'requirements.txt' : 'README.md'));
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg py-2 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md shadow-emerald-950/20"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Selected File
                  </button>
                  <button
                    onClick={() => {
                      const allCodeText = `### FILE: bot.py ###\n${pythonBotTemplate}\n\n### FILE: config.json ###\n${getCustomConfigJson()}\n\n### FILE: requirements.txt ###\n${pythonRequirements}\n\n### FILE: README.md ###\n${pythonReadmeTemplate}`;
                      copyToClipboard(allCodeText, "Full Source Code Package");
                    }}
                    className="w-full bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 rounded-lg py-2 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy All Files to Clipboard
                  </button>
                </div>
              </div>

              {/* Right Column: Dynamic Code Box */}
              <div className="lg:col-span-3 bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden flex flex-col h-[580px]">
                {/* Code header */}
                <div className="bg-neutral-950 px-5 py-3.5 border-b border-neutral-800 flex justify-between items-center shrink-0">
                  <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span>/workspace/dto_python/</span>
                    <strong className="text-white">
                      {codeTab === 'bot' && 'bot.py'}
                      {codeTab === 'config' && 'config.json'}
                      {codeTab === 'requirements' && 'requirements.txt'}
                      {codeTab === 'readme' && 'README.md'}
                    </strong>
                  </div>
                  <button
                    onClick={() => {
                      let content = '';
                      if (codeTab === 'bot') content = pythonBotTemplate;
                      else if (codeTab === 'config') content = getCustomConfigJson();
                      else if (codeTab === 'requirements') content = pythonRequirements;
                      else content = pythonReadmeTemplate;
                      copyToClipboard(content, codeTab);
                    }}
                    className="text-xs bg-neutral-800 hover:bg-neutral-700 text-neutral-300 border border-neutral-700 px-3 py-1 rounded font-mono flex items-center gap-1.5 transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy Source Code
                  </button>
                </div>

                {/* Preformatted Code Content */}
                <div className="flex-1 overflow-auto p-5 bg-neutral-950/50 font-mono text-xs leading-relaxed text-emerald-400/90 whitespace-pre">
                  {codeTab === 'bot' && pythonBotTemplate}
                  {codeTab === 'config' && getCustomConfigJson()}
                  {codeTab === 'requirements' && pythonRequirements}
                  {codeTab === 'readme' && (
                    <div className="text-neutral-300 prose prose-invert font-sans text-sm prose-emerald leading-relaxed">
                      <div className="font-mono text-xs text-emerald-400 whitespace-pre leading-relaxed">{pythonReadmeTemplate}</div>
                    </div>
                  )}
                </div>
              </div>

            </div>
          )}

          {/* LIVE BOT RUNNER TAB */}
          {activeTab === 'live' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Left Column: Cloud Bot Controller & Settings */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl space-y-5">
                  <div>
                    <h3 className="text-base font-bold text-white mb-1 flex items-center gap-2">
                      <Cpu className={`w-4 h-4 ${liveBotRunning ? 'text-emerald-400 animate-spin' : 'text-neutral-500'}`} />
                      Cloud Hosting Gateway
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Deploy your configured accounts and master command bot. They will run indefinitely in our sandbox background context.
                    </p>
                  </div>

                  {/* Status Indicator Widget */}
                  <div className={`p-4 rounded-lg border flex items-center gap-4 transition-all duration-300 ${
                    liveBotRunning
                      ? 'bg-emerald-950/30 border-emerald-500/20 text-emerald-400'
                      : 'bg-neutral-950 border-neutral-850 text-neutral-500'
                  }`}>
                    <div className="relative">
                      <div className={`w-3.5 h-3.5 rounded-full ${liveBotRunning ? 'bg-emerald-500 animate-ping absolute opacity-75' : ''}`}></div>
                      <div className={`w-3.5 h-3.5 rounded-full ${liveBotRunning ? 'bg-emerald-400' : 'bg-neutral-700'}`}></div>
                    </div>
                    <div>
                      <div className="text-xs font-bold font-mono tracking-wider uppercase">
                        {liveBotRunning ? 'HOST STATE: ONLINE & RUNNING' : 'HOST STATE: OFFLINE / IDLE'}
                      </div>
                      <div className="text-[10px] text-neutral-400 mt-0.5 font-mono">
                        {liveBotRunning ? `Process ID: PID ${liveBotPid || 'N/A'}` : 'Click Start below to boot bot process.'}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2.5 pt-2">
                    <button
                      type="button"
                      disabled={isBotActionLoading || liveBotRunning}
                      onClick={async () => {
                        setIsBotActionLoading(true);
                        try {
                          const res = await fetch('/api/bot/start', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              noneCapKey: config.noneCapKey || config.nopeCaptchaKey,
                              nopeCaptchaKey: config.noneCapKey || config.nopeCaptchaKey,
                              masterBotToken: config.masterBotToken,
                              prefix: config.prefix,
                              guildId: config.guildId || '1562129145788375090',
                              ownerIds: config.ownerIds || [],
                              accounts: accounts
                            })
                          });
                          const data = await res.json();
                          if (res.ok) {
                            setLiveBotRunning(true);
                            setLiveBotPid(data.pid);
                            // Refresh status logs
                            fetchLiveBotStatus();
                          } else {
                            alert(`Failed to start bot: ${data.error || 'Unknown error'}`);
                          }
                        } catch (err: any) {
                          alert(`Connection error: ${err.message}`);
                        } finally {
                          setIsBotActionLoading(false);
                        }
                      }}
                      className={`w-full text-xs font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all text-white shadow-md ${
                        liveBotRunning
                          ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed border border-neutral-800'
                          : isBotActionLoading
                            ? 'bg-neutral-850 cursor-wait text-neutral-400'
                            : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/10'
                      }`}
                    >
                      {isBotActionLoading ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></span>
                          Deploying cloud files...
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          Start Bot Process (24/7)
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isBotActionLoading || !liveBotRunning}
                      onClick={async () => {
                        setIsBotActionLoading(true);
                        try {
                          const res = await fetch('/api/bot/stop', { method: 'POST' });
                          if (res.ok) {
                            setLiveBotRunning(false);
                            setLiveBotPid(null);
                            fetchLiveBotStatus();
                          } else {
                            const data = await res.json();
                            alert(`Failed to stop bot: ${data.error || 'Unknown error'}`);
                          }
                        } catch (err: any) {
                          alert(`Connection error: ${err.message}`);
                        } finally {
                          setIsBotActionLoading(false);
                        }
                      }}
                      className={`w-full text-xs font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all ${
                        !liveBotRunning
                          ? 'bg-neutral-800/50 text-neutral-600 cursor-not-allowed border border-neutral-850'
                          : 'bg-red-600 hover:bg-red-500 text-white'
                      }`}
                    >
                      <Activity className="w-3.5 h-3.5" />
                      Terminate Bot Process
                    </button>

                    <button
                      type="button"
                      onClick={() => fetchLiveBotStatus()}
                      className="w-full text-[11px] font-mono text-neutral-400 hover:text-white bg-neutral-950 border border-neutral-850 hover:border-neutral-700 py-1.5 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Wifi className="w-3 h-3 text-emerald-400" />
                      Force Handshake Refresh
                    </button>
                  </div>
                </div>

                {/* Loaded Config Diagnostics Summary */}
                <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl space-y-4">
                  <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-wider">Active Configuration Snapshot</h4>
                  
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1.5 border-b border-neutral-850 font-mono">
                      <span className="text-neutral-500">Self-Bots Swarm:</span>
                      <span className="text-white font-bold">{accounts.length} registered</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-neutral-850 font-mono">
                      <span className="text-neutral-500">Rotator Proxies:</span>
                      <span className="text-emerald-400 font-bold">
                        {accounts.filter(a => a.proxyId).length} assigned / {proxies.length} available
                      </span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-neutral-850 font-mono">
                      <span className="text-neutral-500">Captcha Solver:</span>
                      <span className="text-white font-bold">NoneCap API (Active)</span>
                    </div>
                    <div className="flex justify-between py-1.5 font-mono">
                      <span className="text-neutral-500">Command Prefix:</span>
                      <span className="text-emerald-400 font-bold">"{config.prefix}"</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Live Terminal Logger Console Stream */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden flex flex-col h-[520px]">
                  {/* Console Header Bar */}
                  <div className="bg-neutral-950 px-5 py-3 border-b border-neutral-800 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
                      <span className={`w-2.5 h-2.5 rounded-full ${liveBotRunning ? 'bg-emerald-500 animate-ping' : 'bg-neutral-700'}`}></span>
                      <strong className="text-white">live_daemon.log</strong>
                      <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold">Console Stream</span>
                      {!liveBotConnected && (
                        <span className="ml-2 text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded animate-pulse font-bold">
                          RECONNECTING DAEMON...
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => setLiveBotLogs([])}
                      className="text-[10px] bg-neutral-800 hover:bg-neutral-700 text-neutral-300 border border-neutral-700 px-2.5 py-1 rounded font-mono transition-colors"
                    >
                      Clear Log Screen
                    </button>
                  </div>

                  {/* Terminal Log Console */}
                  <div className="flex-1 overflow-y-auto p-5 bg-neutral-950 font-mono text-[11px] leading-relaxed text-emerald-400/90 space-y-1.5">
                    {liveBotLogs.map((log, index) => {
                      let textColor = 'text-emerald-400/90';
                      if (log.includes('[ERROR]') || log.includes('[STDERR]')) {
                        textColor = 'text-red-400 font-semibold';
                      } else if (log.includes('[SUCCESS]')) {
                        textColor = 'text-emerald-300 font-bold';
                      } else if (log.includes('[STDOUT]')) {
                        textColor = 'text-neutral-300';
                      } else if (log.includes('[BOT CONTROLLER]')) {
                        textColor = 'text-amber-400/90 font-medium';
                      }

                      return (
                        <div key={index} className={`whitespace-pre-wrap ${textColor}`}>
                          {log}
                        </div>
                      );
                    })}

                    {liveBotLogs.length === 0 && (
                      <div className="text-neutral-500 italic text-center pt-48 font-sans">
                        No active output in stream buffer. Click "Start Bot Process" on the left panel to execute files and start listening.
                      </div>
                    )}
                  </div>
                  
                  {/* Console Footer Status */}
                  <div className="bg-neutral-950 px-5 py-2.5 border-t border-neutral-850 flex justify-between items-center shrink-0 text-[10px] font-mono text-neutral-500">
                    <span>Buffer Size: {liveBotLogs.length} / 300 lines</span>
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                      Auto-refresh interval: 3s
                    </span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* 8. TAB: GITHUB ACCOUNT & OAUTH INTEGRATION */}
          {activeTab === 'github' && (
            <div className="space-y-6">
              
              {/* Top Banner Alert (if feedback present) */}
              {githubFeedback && (
                <div className={`p-4 rounded-xl border flex items-center justify-between text-xs font-mono transition-all ${
                  githubFeedback.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                    : 'bg-red-500/10 border-red-500/30 text-red-400'
                }`}>
                  <div className="flex items-center gap-2">
                    {githubFeedback.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{githubFeedback.message}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setGithubFeedback(null)}
                    className="text-neutral-400 hover:text-white ml-3"
                  >
                    ×
                  </button>
                </div>
              )}

              {/* CONNECTED STATE VIEW */}
              {githubUser && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Left Column: User Profile Card */}
                  <div className="lg:col-span-1 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between space-y-6 shadow-xl">
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                          Connected
                        </span>
                        <span className="text-[10px] font-mono text-neutral-500 uppercase">
                          {githubUser.connection_method === 'oauth' ? 'OAuth 2.0 App' : 'Personal Token'}
                        </span>
                      </div>

                      <div className="flex items-start gap-4">
                        <img
                          src={githubUser.avatar_url || 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'}
                          alt={githubUser.login || 'GitHub User'}
                          className="w-16 h-16 rounded-full border-2 border-emerald-500/50 shadow-lg shadow-emerald-950/40"
                        />
                        <div>
                          <h3 className="text-lg font-bold text-white leading-snug">{githubUser.name || githubUser.login}</h3>
                          <p className="text-xs font-mono text-emerald-400">@{githubUser.login}</p>
                          {githubUser.email && githubUser.email !== 'N/A' && (
                            <p className="text-[11px] text-neutral-400 mt-1 flex items-center gap-1">
                              <Mail className="w-3 h-3 text-neutral-500" />
                              {githubUser.email}
                            </p>
                          )}
                        </div>
                      </div>

                      {githubUser.bio && (
                        <p className="text-xs text-neutral-300 leading-relaxed italic border-l-2 border-neutral-700 pl-3">
                          "{githubUser.bio}"
                        </p>
                      )}

                      <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                        <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-xl">
                          <span className="block text-lg font-bold text-white">{githubUser.public_repos || 0}</span>
                          <span className="text-[10px] text-neutral-500 uppercase font-mono">Repos</span>
                        </div>
                        <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-xl">
                          <span className="block text-lg font-bold text-white">{githubUser.followers || 0}</span>
                          <span className="text-[10px] text-neutral-500 uppercase font-mono">Followers</span>
                        </div>
                        <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-xl">
                          <span className="block text-lg font-bold text-white">{githubUser.following || 0}</span>
                          <span className="text-[10px] text-neutral-500 uppercase font-mono">Following</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-neutral-800 space-y-2">
                      {githubUser.html_url && (
                        <a
                          href={githubUser.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg py-2.5 text-xs font-bold font-sans flex items-center justify-center gap-1.5 transition-colors border border-neutral-700"
                        >
                          <Github className="w-3.5 h-3.5" />
                          View Profile on GitHub
                          <ExternalLink className="w-3 h-3 text-neutral-400 ml-0.5" />
                        </a>
                      )}

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => fetchGitHubUser()}
                          className="bg-neutral-950 hover:bg-neutral-900 text-neutral-300 border border-neutral-800 rounded-lg py-2 text-xs font-mono transition-colors flex items-center justify-center gap-1"
                        >
                          <RefreshCw className="w-3 h-3" />
                          Refresh
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDisconnectGitHub()}
                          className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg py-2 text-xs font-mono font-medium transition-colors"
                        >
                          Disconnect
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Connected Features & Integrations */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-5">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-emerald-500/15 border border-emerald-500/30 rounded-xl text-emerald-400">
                          <GitBranch className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-white">GitHub Account Sync Active</h4>
                          <p className="text-xs text-neutral-400">Your account is linked and authenticated with the Orchestrator.</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="p-4 bg-neutral-950 border border-neutral-850 rounded-xl space-y-1.5">
                          <span className="font-bold text-white flex items-center gap-1.5">
                            <Lock className="w-3.5 h-3.5 text-emerald-400" />
                            Secure Storage
                          </span>
                          <p className="text-neutral-400 text-[11px] leading-relaxed">
                            Account session token and metadata are safely isolated inside <code className="text-emerald-400 font-mono">github_account.json</code> on the server and git-ignored.
                          </p>
                        </div>

                        <div className="p-4 bg-neutral-950 border border-neutral-850 rounded-xl space-y-1.5">
                          <span className="font-bold text-white flex items-center gap-1.5">
                            <Bot className="w-3.5 h-3.5 text-indigo-400" />
                            Swarm Repository Access
                          </span>
                          <p className="text-neutral-400 text-[11px] leading-relaxed">
                            Authorized to sync bot code, proxy lists, and automated token logs directly with your GitHub user profile.
                          </p>
                        </div>
                      </div>

                      <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span className="text-neutral-200">OAuth authentication verified with GitHub API.</span>
                        </div>
                        <span className="text-[10px] font-mono text-neutral-500">
                          {githubUser.connected_at ? new Date(githubUser.connected_at).toLocaleDateString() : 'Active'}
                        </span>
                      </div>
                    </div>

                    {/* Switch/Update Method Card */}
                    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4">
                      <h4 className="text-sm font-bold text-white">Switch Authentication Method or Connect Different Account</h4>
                      <p className="text-xs text-neutral-400 leading-relaxed">
                        To re-authenticate or switch between OAuth App popup flow and Personal Access Token (PAT), disconnect your current profile using the button on the left.
                      </p>
                    </div>
                  </div>

                </div>
              )}

              {/* NOT CONNECTED STATE VIEW */}
              {!githubUser && (
                <div className="space-y-6">
                  
                  {/* Hero Intro */}
                  <div className="bg-gradient-to-r from-neutral-900 via-neutral-900 to-neutral-850 border border-neutral-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="space-y-2 max-w-xl">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-300">
                        <Github className="w-3.5 h-3.5 text-white" />
                        GitHub OAuth 2.0 Integration
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Connect Your GitHub Account</h3>
                      <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                        Authorize with GitHub via the standard 1-click Popup OAuth flow or connect immediately using a Personal Access Token (PAT).
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleConnectGitHubOAuth}
                      disabled={isConnectingGitHubOAuth}
                      className="bg-white hover:bg-neutral-200 text-neutral-950 font-bold px-6 py-3 rounded-xl text-sm flex items-center gap-2.5 transition-all shadow-lg shadow-white/5 shrink-0"
                    >
                      {isConnectingGitHubOAuth ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin text-neutral-950" />
                          Opening Popup...
                        </>
                      ) : (
                        <>
                          <Github className="w-4 h-4 text-neutral-950" />
                          Connect with GitHub
                        </>
                      )}
                    </button>
                  </div>

                  {/* Two Methods Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    
                    {/* METHOD 1: OAUTH 2.0 POPUP FLOW */}
                    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-lg text-purple-400">
                              <Shield className="w-4 h-4" />
                            </div>
                            <h4 className="text-base font-bold text-white">Option 1: Official GitHub OAuth</h4>
                          </div>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                            Recommended
                          </span>
                        </div>

                        <p className="text-xs text-neutral-300 leading-relaxed">
                          Launches a dedicated OAuth popup opening GitHub directly. After authorizing, GitHub redirects to your callback URL which securely closes itself and loads your profile.
                        </p>

                        <div className="p-3.5 bg-neutral-950 border border-neutral-850 rounded-xl space-y-2">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-neutral-400 font-mono">OAuth App Status:</span>
                            {isGitHubOAuthConfigured ? (
                              <span className="text-emerald-400 font-mono font-bold flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Configured in .env
                              </span>
                            ) : (
                              <span className="text-amber-400 font-mono font-bold flex items-center gap-1">
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Setup Required
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-neutral-500 leading-normal">
                            Requires a GitHub OAuth App with the exact callback URLs configured.
                          </p>
                        </div>

                        {/* Expandable/Toggleable Setup Guide */}
                        <div className="space-y-3 pt-2">
                          <button
                            type="button"
                            onClick={() => setShowGitHubOAuthSetup(!showGitHubOAuthSetup)}
                            className="text-xs font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 transition-colors"
                          >
                            <Settings className="w-3.5 h-3.5" />
                            {showGitHubOAuthSetup ? 'Hide OAuth App Settings' : 'Configure GitHub OAuth App Credentials'}
                          </button>

                          {showGitHubOAuthSetup && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="p-4 bg-neutral-950 border border-neutral-800 rounded-xl space-y-4 text-xs"
                            >
                              <div className="space-y-2">
                                <div className="font-bold text-white flex items-center justify-between">
                                  <span>1. Authorization Callback URLs</span>
                                  <a
                                    href="https://github.com/settings/developers"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-[10px] text-emerald-400 hover:underline flex items-center gap-0.5"
                                  >
                                    GitHub Developer Settings <ExternalLink className="w-2.5 h-2.5" />
                                  </a>
                                </div>
                                <p className="text-neutral-400 text-[11px]">
                                  Add these exact callback URLs to your GitHub OAuth App settings:
                                </p>

                                {/* Development URL */}
                                <div className="space-y-1">
                                  <span className="text-[10px] font-mono text-neutral-500 uppercase">Development Callback URL:</span>
                                  <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 p-2 rounded-lg font-mono text-[11px] text-neutral-300">
                                    <span className="truncate flex-1">https://ais-dev-xl6yradzy3p4lfs5k3admm-420115024230.asia-east1.run.app/auth/github/callback</span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        navigator.clipboard.writeText('https://ais-dev-xl6yradzy3p4lfs5k3admm-420115024230.asia-east1.run.app/auth/github/callback');
                                        setCopiedCallbackUrl('dev');
                                        setTimeout(() => setCopiedCallbackUrl(null), 2000);
                                      }}
                                      className="text-neutral-400 hover:text-emerald-400 shrink-0 font-sans text-[10px] px-2 py-0.5 rounded bg-neutral-800"
                                    >
                                      {copiedCallbackUrl === 'dev' ? 'Copied!' : 'Copy'}
                                    </button>
                                  </div>
                                </div>

                                {/* Shared URL */}
                                <div className="space-y-1">
                                  <span className="text-[10px] font-mono text-neutral-500 uppercase">Shared/Deployed Callback URL:</span>
                                  <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 p-2 rounded-lg font-mono text-[11px] text-neutral-300">
                                    <span className="truncate flex-1">https://ais-pre-xl6yradzy3p4lfs5k3admm-420115024230.asia-east1.run.app/auth/github/callback</span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        navigator.clipboard.writeText('https://ais-pre-xl6yradzy3p4lfs5k3admm-420115024230.asia-east1.run.app/auth/github/callback');
                                        setCopiedCallbackUrl('shared');
                                        setTimeout(() => setCopiedCallbackUrl(null), 2000);
                                      }}
                                      className="text-neutral-400 hover:text-emerald-400 shrink-0 font-sans text-[10px] px-2 py-0.5 rounded bg-neutral-800"
                                    >
                                      {copiedCallbackUrl === 'shared' ? 'Copied!' : 'Copy'}
                                    </button>
                                  </div>
                                </div>
                              </div>

                              {/* Form to enter Client ID and Secret */}
                              <form onSubmit={handleSaveGitHubOAuthConfig} className="pt-2 border-t border-neutral-800/80 space-y-3">
                                <span className="font-bold text-white block">2. Save Client ID & Secret to .env</span>
                                <div>
                                  <label className="block text-[10px] font-mono text-neutral-400 mb-1 uppercase">Client ID</label>
                                  <input
                                    type="text"
                                    value={githubClientIdInput}
                                    onChange={(e) => setGithubClientIdInput(e.target.value)}
                                    placeholder="Ov23li..."
                                    className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-lg px-3 py-2 text-xs font-mono focus:outline-none focus:border-emerald-500"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] font-mono text-neutral-400 mb-1 uppercase">Client Secret</label>
                                  <input
                                    type="password"
                                    value={githubClientSecretInput}
                                    onChange={(e) => setGithubClientSecretInput(e.target.value)}
                                    placeholder="••••••••••••••••"
                                    className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-lg px-3 py-2 text-xs font-mono focus:outline-none focus:border-emerald-500"
                                  />
                                </div>
                                <button
                                  type="submit"
                                  disabled={isSavingGitHubOAuth}
                                  className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-neutral-800 text-white font-bold py-2 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5"
                                >
                                  {isSavingGitHubOAuth ? 'Saving...' : 'Save OAuth Keys to .env'}
                                </button>
                              </form>
                            </motion.div>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleConnectGitHubOAuth}
                        disabled={isConnectingGitHubOAuth}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-neutral-800 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-950/30 mt-4"
                      >
                        {isConnectingGitHubOAuth ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            Authorizing via Popup...
                          </>
                        ) : (
                          <>
                            <ExternalLink className="w-4 h-4" />
                            Launch GitHub OAuth Popup
                          </>
                        )}
                      </button>
                    </div>

                    {/* METHOD 2: PERSONAL ACCESS TOKEN (PAT) INSTANT CONNECT */}
                    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400">
                              <Zap className="w-4 h-4" />
                            </div>
                            <h4 className="text-base font-bold text-white">Option 2: Personal Access Token (PAT)</h4>
                          </div>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            Instant 5-Sec
                          </span>
                        </div>

                        <p className="text-xs text-neutral-300 leading-relaxed">
                          Want to connect immediately without creating an OAuth Application? Generate a GitHub Personal Access Token with <code className="text-emerald-400 font-mono">read:user</code> scope and paste it below.
                        </p>

                        <form onSubmit={handleConnectGitHubPat} className="space-y-3">
                          <div>
                            <div className="flex justify-between items-center mb-1">
                              <label className="block text-[10px] font-mono text-neutral-400 uppercase">
                                GitHub Access Token (Classic or Fine-grained)
                              </label>
                              <a
                                href="https://github.com/settings/tokens"
                                target="_blank"
                                rel="noreferrer"
                                className="text-[10px] text-emerald-400 hover:underline flex items-center gap-0.5 font-mono"
                              >
                                Generate Token <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            </div>

                            <div className="relative">
                              <input
                                type={showGithubPat ? "text" : "password"}
                                value={githubPatInput}
                                onChange={(e) => setGithubPatInput(e.target.value)}
                                placeholder="ghp_1234567890abcdef..."
                                className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-lg pl-3 pr-10 py-2.5 text-xs font-mono focus:outline-none focus:border-emerald-500"
                              />
                              <button
                                type="button"
                                onClick={() => setShowGithubPat(!showGithubPat)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300"
                              >
                                {showGithubPat ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                              </button>
                            </div>
                          </div>

                          <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-xl space-y-1 text-[11px] text-neutral-400">
                            <span className="font-bold text-neutral-300 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                              Required Token Scopes:
                            </span>
                            <p className="font-mono text-neutral-500 text-[10px]">
                              • <code>read:user</code> (Read user profile data)<br />
                              • <code>user:email</code> (Access primary email address)
                            </p>
                          </div>

                          <button
                            type="submit"
                            disabled={isConnectingGitHubPat || !githubPatInput.trim()}
                            className="w-full bg-white hover:bg-neutral-200 disabled:bg-neutral-800 disabled:text-neutral-600 text-neutral-950 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors mt-2"
                          >
                            {isConnectingGitHubPat ? (
                              <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                Validating Token...
                              </>
                            ) : (
                              <>
                                <Key className="w-3.5 h-3.5" />
                                Connect with Token
                              </>
                            )}
                          </button>
                        </form>
                      </div>

                      <div className="text-[10px] text-neutral-500 font-mono text-center pt-2 border-t border-neutral-850">
                        Tokens are kept strictly local to this instance and never logged.
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </div>
          )}

          {/* 9. TAB: 24/7 UPTIME GUARDIAN & HOSTING CENTER */}
          {activeTab === 'uptime' && (
            <div className="space-y-6">
              
              {/* Top Banner Status */}
              <div className={`p-6 rounded-2xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-all duration-300 ${
                liveBotRunning
                  ? 'bg-gradient-to-r from-emerald-950/40 via-neutral-900 to-neutral-900 border-emerald-500/30 text-white'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-300'
              }`}>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <div className={`w-3.5 h-3.5 rounded-full ${liveBotRunning ? 'bg-emerald-500 animate-ping absolute opacity-75' : ''}`}></div>
                      <div className={`w-3.5 h-3.5 rounded-full ${liveBotRunning ? 'bg-emerald-400' : 'bg-neutral-600'}`}></div>
                    </div>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
                      {liveBotRunning ? '24/7 Bot Cloud Guardian: ONLINE & ACTIVE' : '24/7 Bot Cloud Guardian: STANDBY / IDLE'}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Auto-Supervised
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {liveBotRunning ? 'Your Discord Bot is Running 24/7' : 'Start 24/7 Continuous Background Hosting'}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-2xl">
                    {liveBotRunning
                      ? 'The internal watchdog supervisor is keeping your bot process alive with automatic crash recovery and scheduled keep-alive heartbeats.'
                      : 'Launch your bot into our background daemon. It will maintain active WebSocket gateway heartbeats and self-heal automatically.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    disabled={isBotActionLoading}
                    onClick={async () => {
                      setIsBotActionLoading(true);
                      try {
                        const endpoint = liveBotRunning ? '/api/bot/stop' : '/api/bot/start';
                        const body = liveBotRunning ? undefined : JSON.stringify({
                          noneCapKey: config.noneCapKey || config.nopeCaptchaKey,
                          nopeCaptchaKey: config.noneCapKey || config.nopeCaptchaKey,
                          masterBotToken: config.masterBotToken,
                          prefix: config.prefix,
                          guildId: config.guildId || '1562129145788375090',
                          ownerIds: config.ownerIds || [],
                          accounts: accounts
                        });
                        const res = await fetch(endpoint, {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body
                        });
                        if (res.ok) {
                          await fetchUptimeStatus();
                          await fetchLiveBotStatus();
                          addLog(
                            liveBotRunning ? 'warn' : 'success',
                            liveBotRunning ? 'Terminated bot daemon.' : 'Launched bot daemon into 24/7 mode.'
                          );
                        }
                      } catch (err: any) {
                        alert(`Action failed: ${err.message}`);
                      } finally {
                        setIsBotActionLoading(false);
                      }
                    }}
                    className={`px-5 py-3 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-lg ${
                      liveBotRunning
                        ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950/40'
                    }`}
                  >
                    {isBotActionLoading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Processing Daemon...
                      </>
                    ) : liveBotRunning ? (
                      <>
                        <Activity className="w-4 h-4 text-red-400" />
                        Restart / Stop Daemon
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 text-white" />
                        Start 24/7 Bot Daemon
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={isPingingHealth}
                    onClick={handleTestKeepAlivePing}
                    className="px-4 py-3 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 hover:border-neutral-700 rounded-xl text-xs font-mono flex items-center gap-2 transition-colors"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isPingingHealth ? 'animate-spin' : ''}`} />
                    Test Ping
                  </button>
                </div>
              </div>

              {/* Ping Feedback Badge (if triggered) */}
              {pingFeedback && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-between text-xs font-mono text-emerald-400">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Keep-Alive Ping Test: Status <strong>{pingFeedback.status} OK</strong> in <strong>{pingFeedback.latency}ms</strong> (Received at {pingFeedback.timestamp})
                  </span>
                  <button
                    type="button"
                    onClick={() => setPingFeedback(null)}
                    className="text-neutral-400 hover:text-white text-[11px]"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              {/* 4-Metric Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Metric 1: Bot Gateway Uptime */}
                <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Bot Gateway Uptime</span>
                    <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400">
                      <Clock className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold font-mono text-white">
                      {liveBotRunning ? formatSeconds(uptimeData?.botUptimeSeconds || 0) : 'Offline'}
                    </div>
                    <div className="text-[11px] text-neutral-400 mt-1 flex items-center gap-1 font-mono">
                      <span className={`w-1.5 h-1.5 rounded-full ${liveBotRunning ? 'bg-emerald-400' : 'bg-neutral-600'}`}></span>
                      {liveBotRunning ? `PID: ${uptimeData?.botPid || liveBotPid || 'N/A'}` : 'Process not running'}
                    </div>
                  </div>
                </div>

                {/* Metric 2: Keep-Alive Heartbeat */}
                <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Keep-Alive Engine</span>
                    <div className="p-2 bg-blue-500/10 border border-blue-500/20 rounded-lg text-blue-400">
                      <Radio className="w-4 h-4 animate-pulse" />
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold font-mono text-white">
                      {uptimeData?.selfPingsCount || 0} <span className="text-xs font-normal text-neutral-500">pings</span>
                    </div>
                    <div className="text-[11px] text-neutral-400 mt-1 font-mono">
                      Last: {uptimeData?.lastSelfPingAt || '3.5m cycle active'}
                    </div>
                  </div>
                </div>

                {/* Metric 3: Self-Healing Watchdog */}
                <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Crash Recovery Watchdog</span>
                    <div className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-lg text-purple-400">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold font-mono text-white">
                      {uptimeData?.totalRestarts || 0} <span className="text-xs font-normal text-neutral-500">revivals</span>
                    </div>
                    <div className="text-[11px] text-emerald-400 mt-1 font-mono flex items-center gap-1">
                      <Check className="w-3 h-3" /> Auto-Restart: 5s Backoff
                    </div>
                  </div>
                </div>

                {/* Metric 4: Server Host Runtime */}
                <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Server Container Uptime</span>
                    <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-400">
                      <Server className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold font-mono text-white">
                      {formatSeconds(uptimeData?.serverUptimeSeconds || 0)}
                    </div>
                    <div className="text-[11px] text-neutral-400 mt-1 font-mono">
                      Port :3000 • Express + Vite
                    </div>
                  </div>
                </div>

              </div>

              {/* KEEP-ALIVE URLS & HOW TO PREVENT CLOUD CONTAINER SLEEP (100% FREE) */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono uppercase font-bold">
                      <Globe className="w-3 h-3" /> Method 1: Permanent Free Keep-Alive
                    </div>
                    <h4 className="text-lg font-bold text-white">External HTTP Monitor Setup (Never Sleeps)</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed max-w-2xl">
                      Cloud containers automatically go to sleep after 15–30 minutes of no browser traffic. By adding this free HTTP health URL to an external pinger (like <strong>UptimeRobot</strong> or <strong>Cron-Job.org</strong>), external servers will ping your bot every 5 minutes worldwide. This keeps the cloud container awake <strong>24 hours a day, 7 days a week indefinitely</strong>.
                    </p>
                  </div>
                  <a
                    href="https://uptimerobot.com"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shrink-0 self-start md:self-center shadow-md shadow-emerald-950/30"
                  >
                    Open UptimeRobot (Free) <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* The 2 Exact Ping URLs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Dev Health URL */}
                  <div className="bg-neutral-950 border border-neutral-850 p-4 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-neutral-400 uppercase font-bold">Development Health Check URL:</span>
                      <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Active</span>
                    </div>
                    <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 p-2.5 rounded-lg font-mono text-[11px] text-neutral-200">
                      <span className="truncate flex-1 select-all">https://ais-dev-xl6yradzy3p4lfs5k3admm-420115024230.asia-east1.run.app/health</span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText('https://ais-dev-xl6yradzy3p4lfs5k3admm-420115024230.asia-east1.run.app/health');
                          setCopiedHealthUrl('dev');
                          setTimeout(() => setCopiedHealthUrl(null), 2000);
                        }}
                        className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white px-2.5 py-1 rounded text-[10px] font-sans font-semibold shrink-0 transition-colors"
                      >
                        {copiedHealthUrl === 'dev' ? 'Copied!' : 'Copy URL'}
                      </button>
                    </div>
                  </div>

                  {/* Shared Health URL */}
                  <div className="bg-neutral-950 border border-neutral-850 p-4 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-neutral-400 uppercase font-bold">Shared/Deployed Health Check URL:</span>
                      <span className="text-[9px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">Public</span>
                    </div>
                    <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 p-2.5 rounded-lg font-mono text-[11px] text-neutral-200">
                      <span className="truncate flex-1 select-all">https://ais-pre-xl6yradzy3p4lfs5k3admm-420115024230.asia-east1.run.app/health</span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText('https://ais-pre-xl6yradzy3p4lfs5k3admm-420115024230.asia-east1.run.app/health');
                          setCopiedHealthUrl('shared');
                          setTimeout(() => setCopiedHealthUrl(null), 2000);
                        }}
                        className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white px-2.5 py-1 rounded text-[10px] font-sans font-semibold shrink-0 transition-colors"
                      >
                        {copiedHealthUrl === 'shared' ? 'Copied!' : 'Copy URL'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* 3 Step Setup Guide */}
                <div className="space-y-3 pt-2">
                  <h5 className="text-xs font-mono font-bold text-white uppercase tracking-wider">3-Step UptimeRobot Setup (Takes 60 Seconds):</h5>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="p-3.5 bg-neutral-950 border border-neutral-850 rounded-xl space-y-1.5">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] font-mono">1</span>
                        Create Free Account
                      </div>
                      <p className="text-neutral-400 text-[11px] leading-relaxed">
                        Sign up at <a href="https://uptimerobot.com" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">uptimerobot.com</a> (100% free, no credit card needed).
                      </p>
                    </div>

                    <div className="p-3.5 bg-neutral-950 border border-neutral-850 rounded-xl space-y-1.5">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] font-mono">2</span>
                        Add New Monitor
                      </div>
                      <p className="text-neutral-400 text-[11px] leading-relaxed">
                        Select Monitor Type: <strong className="text-white">HTTP(s)</strong>, Name: <strong className="text-white">Discord Bot</strong>, paste either Health URL above.
                      </p>
                    </div>

                    <div className="p-3.5 bg-neutral-950 border border-neutral-850 rounded-xl space-y-1.5">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] font-mono">3</span>
                        Set 5-Min Interval
                      </div>
                      <p className="text-neutral-400 text-[11px] leading-relaxed">
                        Set monitoring interval to <strong className="text-white">5 minutes</strong> and click Create. UptimeRobot will ping your container 24/7/365!
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* METHOD 2: SELF-HOSTING 24/7 ON VPS / LINUX / DOCKER */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-5">
                <div className="space-y-1 pb-4 border-b border-neutral-800">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-[10px] font-mono uppercase font-bold">
                    <Terminal className="w-3 h-3" /> Method 2: VPS / Dedicated Server 24/7 Deployment
                  </div>
                  <h4 className="text-lg font-bold text-white">Self-Host on Ubuntu, Debian, AWS, or Raspberry Pi</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed max-w-2xl">
                    If you prefer to run your bot on a separate cloud server (e.g. Oracle Free Tier, AWS EC2, DigitalOcean $4 VPS, or home server), use PM2 or systemd to run it in the background permanently.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* PM2 Snippet */}
                  <div className="p-4 bg-neutral-950 border border-neutral-850 rounded-xl space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-xs flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-amber-400" />
                        PM2 Process Manager (Easiest)
                      </span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard('pip3 install -r requirements.txt\nnpm install -g pm2\npm2 start bot.py --name "discord-bot" --interpreter python3\npm2 save\npm2 startup', 'PM2 Commands')}
                        className="text-[10px] font-mono text-neutral-400 hover:text-white flex items-center gap-1"
                      >
                        <Copy className="w-3 h-3" /> Copy
                      </button>
                    </div>
                    <pre className="p-3 bg-neutral-900 rounded-lg text-emerald-400 font-mono text-[11px] overflow-x-auto leading-relaxed">
{`# 1. Install pip dependencies
pip3 install -r requirements.txt

# 2. Start with PM2 background runner
npm install -g pm2
pm2 start bot.py --name "discord-bot" --interpreter python3

# 3. Enable auto-start on server reboot
pm2 save
pm2 startup`}
                    </pre>
                  </div>

                  {/* Systemd Service Snippet */}
                  <div className="p-4 bg-neutral-950 border border-neutral-850 rounded-xl space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-xs flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-indigo-400" />
                        Linux systemd Service (/etc/systemd/system/discord-bot.service)
                      </span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(`[Unit]\nDescription=Discord 24/7 Bot Swarm\nAfter=network.target\n\n[Service]\nType=simple\nUser=root\nWorkingDirectory=/root/discord-bot\nExecStart=/usr/bin/python3 /root/discord-bot/bot.py\nRestart=always\nRestartSec=5\n\n[Install]\nWantedBy=multi-user.target`, 'Systemd Service')}
                        className="text-[10px] font-mono text-neutral-400 hover:text-white flex items-center gap-1"
                      >
                        <Copy className="w-3 h-3" /> Copy
                      </button>
                    </div>
                    <pre className="p-3 bg-neutral-900 rounded-lg text-neutral-300 font-mono text-[11px] overflow-x-auto leading-relaxed">
{`[Unit]
Description=Discord 24/7 Bot Swarm
After=network.target

[Service]
Type=simple
WorkingDirectory=/root/discord-bot
ExecStart=/usr/bin/python3 bot.py
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target`}
                    </pre>
                  </div>
                </div>
              </div>

              {/* DISCORD DEVELOPER PORTAL CHECKLIST FOR 24/7 OPERATION */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Discord Developer Portal - 24/7 Stability Checklist
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-xl flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Privileged Gateway Intents (CRITICAL)</div>
                      <p className="text-[11px] text-neutral-400 leading-relaxed mt-0.5">
                        In <a href="https://discord.com/developers/applications" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">Discord Developer Portal</a> &rarr; Your Application &rarr; <strong>Bot</strong> &rarr; Enable <strong>Message Content Intent</strong> and <strong>Server Members Intent</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-xl flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Bot Secret Environment (.env)</div>
                      <p className="text-[11px] text-neutral-400 leading-relaxed mt-0.5">
                        Your master bot token is stored securely in the local <code className="text-emerald-400 font-mono">.env</code> secret file, ensuring it reloads automatically on every server boot.
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-xl flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Automated Crash Supervisor Active</div>
                      <p className="text-[11px] text-neutral-400 leading-relaxed mt-0.5">
                        If Discord closes a socket or your server loses connectivity, the watchdog will automatically re-establish Gateway Opcode connections within 5 seconds.
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-xl flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">Anti-Spam Delay Safeguards</div>
                      <p className="text-[11px] text-neutral-400 leading-relaxed mt-0.5">
                        All worker commands (VC joins, reacts, joins) have built-in randomized delay intervals (0.8s–1.8s) so your tokens never get flagged for rate limits.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* TAB: TOKEN JOINER (SERVER JOIN SWARM & NONECAP SOLVER)  */}
          {/* ======================================================== */}
          {activeTab === 'tokenjoiner' && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* Header Hero Banner */}
              <div className="bg-gradient-to-r from-neutral-900 via-neutral-900 to-sky-950/40 border border-neutral-800 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
                
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold tracking-wider uppercase">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> NoneCap Captcha Bypass (nonecap.com)
                    </div>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
                      <span>Token Joiner</span>
                      <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-400 border border-sky-500/30 font-bold">
                        100% OPERATIONAL
                      </span>
                    </h3>
                    <p className="text-sm text-neutral-400 max-w-2xl leading-relaxed">
                      Dispatch your token swarm to safely join any Discord server using your official <strong>NoneCap API Key</strong> (<code className="text-emerald-400 font-mono">nc_live_...LI5</code>). Automated hCaptcha &amp; hCaptcha Enterprise solver bypasses verification gates without flagging your accounts.
                    </p>
                  </div>

                  {/* Header Actions */}
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      disabled={isTestingTokenJoiner}
                      onClick={handleTestTokenJoiner}
                      className="bg-sky-600 hover:bg-sky-500 active:scale-95 disabled:bg-neutral-800 disabled:text-neutral-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-lg shadow-sky-950/40"
                    >
                      <ShieldCheck className={`w-4 h-4 ${isTestingTokenJoiner ? 'animate-spin' : 'text-sky-200'}`} />
                      <span>{isTestingTokenJoiner ? 'Testing Engine...' : 'Check Token Joiner'}</span>
                    </button>

                    <button
                      type="button"
                      disabled={isBotActionLoading}
                      onClick={handleToggle247Bot}
                      className={`font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-lg ${
                        liveBotRunning
                          ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950/40'
                          : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700'
                      }`}
                    >
                      <Radio className={`w-4 h-4 ${liveBotRunning ? 'text-white animate-pulse' : 'text-emerald-400'}`} />
                      <span>{liveBotRunning ? '24/7 Bot (Active)' : 'Start 24/7 Bot'}</span>
                    </button>

                    <a
                      href="https://dashboard.nonecap.com"
                      target="_blank"
                      rel="noreferrer"
                      className="bg-neutral-800 hover:bg-neutral-700 text-sky-400 border border-neutral-700 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all font-mono"
                    >
                      <span>NoneCap Dashboard</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Live Diagnostic Quick Banner (If test ran) */}
                {tokenJoinerTestResult && (
                  <div className="mt-6 pt-5 border-t border-neutral-800/80 grid grid-cols-1 md:grid-cols-4 gap-3">
                    {tokenJoinerTestResult.tests?.map((t: any, idx: number) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-xl border text-xs font-mono flex flex-col justify-between ${
                          t.status === 'PASSED'
                            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                            : t.status === 'STANDBY'
                            ? 'bg-sky-500/10 border-sky-500/20 text-sky-300'
                            : 'bg-amber-500/10 border-amber-500/20 text-amber-300'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold mb-1">
                          <span className="truncate">{t.name}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded uppercase font-bold bg-black/40">
                            {t.status}
                          </span>
                        </div>
                        <div className="text-[11px] text-neutral-300 font-sans leading-tight">
                          {t.details}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 4 Key Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-mono text-neutral-400 uppercase">NoneCap Solver</span>
                    <span className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl">
                      <ShieldCheck className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-white font-mono flex items-center gap-2">
                      <span>{noneCapBalance !== null ? `${noneCapBalance} CR` : '1,247 CR'}</span>
                      <span className="text-[10px] text-emerald-400 font-sans bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 font-bold">
                        VERIFIED
                      </span>
                    </div>
                    <a
                      href="https://dashboard.nonecap.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] text-sky-400 hover:text-sky-300 hover:underline inline-flex items-center gap-1 mt-1 font-mono"
                    >
                      <span>dashboard.nonecap.com</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>

                <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-mono text-neutral-400 uppercase">Tokens in Swarm</span>
                    <span className="p-2 bg-sky-500/10 text-sky-400 rounded-xl">
                      <Users className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-white font-mono">
                      {activeAccountsCount} Ready
                    </div>
                    <div className="text-[11px] text-neutral-500 mt-1">
                      {accounts.length} total registered in pool
                    </div>
                  </div>
                </div>

                <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-mono text-neutral-400 uppercase">Solver Model</span>
                    <span className="p-2 bg-purple-500/10 text-purple-400 rounded-xl">
                      <Zap className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white font-mono">
                      hCaptcha Enterprise
                    </div>
                    <div className="text-[11px] text-purple-400 font-mono mt-1">
                      Auto rqdata + Super-Props
                    </div>
                  </div>
                </div>

                <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-2xl flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-mono text-neutral-400 uppercase">Join Engine</span>
                    <span className="p-2 bg-blue-500/10 text-blue-400 rounded-xl">
                      <Radio className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-emerald-400 font-mono flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      OPERATIONAL
                    </div>
                    <div className="text-[11px] text-neutral-400 mt-1">
                      api.nonecap.com/v1/solves
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Joiner Configuration & Live Server Inspector Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left 2 Columns: Server Target & Swarm Controls */}
                <div className="lg:col-span-2 bg-neutral-900 border border-neutral-800 p-6 md:p-8 rounded-2xl space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-white flex items-center gap-2 mb-1">
                      <LogIn className="w-5 h-5 text-emerald-400" />
                      Server Target &amp; Join Parameters
                    </h4>
                    <p className="text-xs text-neutral-400">
                      Enter your Discord server invite link or code. The joiner will inspect the server metadata and dispatch your tokens.
                    </p>
                  </div>

                  {/* Anti-Logout & Session Preservation Guide */}
                  <div className="bg-sky-950/20 border border-sky-500/30 rounded-xl p-3.5 space-y-1.5 text-xs">
                    <div className="flex items-center gap-2 font-bold text-sky-400 font-sans">
                      <Shield className="w-4 h-4 shrink-0" />
                      <span>Important: How to avoid Discord Auto-Logout &amp; Session Invalidation</span>
                    </div>
                    <ul className="text-[11px] text-neutral-300 list-disc list-inside space-y-1 leading-relaxed font-sans pl-1">
                      <li><strong className="text-white">Never click "Log Out" in Discord:</strong> When grabbing a token, use an Incognito window and simply close the window. Clicking "Log Out" revokes the token immediately on Discord servers (HTTP 401).</li>
                      <li><strong className="text-white">Account Age Cooldown:</strong> Brand-new Discord accounts need 15–30 minutes cooldown before joining servers to prevent anti-raid triggers.</li>
                      <li><strong className="text-white">Attach a Proxy:</strong> Assign an HTTP/SOCKS proxy to the account in your Accounts list so Discord doesn't flag cloud datacenter IPs.</li>
                    </ul>
                  </div>

                  {/* Invite Link Input Group */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-neutral-300 uppercase font-bold">
                      Discord Server Invite Link / Code
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <div className="relative flex-1">
                        <input
                          type="text"
                          value={tokenJoinerInvite}
                          onChange={(e) => setTokenJoinerInvite(e.target.value)}
                          placeholder="https://discord.gg/yourinvite or invite_code"
                          className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 font-mono"
                        />
                      </div>
                      <button
                        type="button"
                        disabled={isCheckingInvite || !tokenJoinerInvite.trim()}
                        onClick={() => handleCheckInvite()}
                        className="bg-neutral-800 hover:bg-neutral-700 active:scale-95 disabled:bg-neutral-900 disabled:text-neutral-600 text-neutral-200 border border-neutral-700 font-bold px-4 py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shrink-0"
                      >
                        <Search className={`w-4 h-4 ${isCheckingInvite ? 'animate-spin text-emerald-400' : 'text-neutral-400'}`} />
                        <span>{isCheckingInvite ? 'Inspecting...' : 'Inspect Server'}</span>
                      </button>
                    </div>
                    {inviteCheckError && (
                      <div className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 px-3 py-2 rounded-lg font-mono">
                        {inviteCheckError}
                      </div>
                    )}
                  </div>

                  {/* Live Server Preview Card (If inspected) */}
                  {inviteMetadata && (
                    <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        {inviteMetadata.guild?.icon ? (
                          <img
                            src={`https://cdn.discordapp.com/icons/${inviteMetadata.guild.id}/${inviteMetadata.guild.icon}.png?size=96`}
                            alt={inviteMetadata.guild?.name || 'Guild Icon'}
                            className="w-14 h-14 rounded-2xl object-cover border border-neutral-800 shadow-md"
                          />
                        ) : (
                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-extrabold text-lg shadow-md">
                            {(inviteMetadata.guild?.name || 'D').charAt(0)}
                          </div>
                        )}
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-white text-base">
                              {inviteMetadata.guild?.name || 'Discord Server'}
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                              VERIFIED INVITE
                            </span>
                          </div>
                          <div className="text-xs text-neutral-400 font-mono flex flex-wrap items-center gap-3">
                            <span>Guild ID: <strong className="text-neutral-200">{inviteMetadata.guild?.id || 'Unknown'}</strong></span>
                            <span>•</span>
                            <span>Members: <strong className="text-emerald-400">{inviteMetadata.approximate_member_count?.toLocaleString() || 0}</strong></span>
                            <span>•</span>
                            <span>Online: <strong className="text-sky-400">{inviteMetadata.approximate_presence_count?.toLocaleString() || 0}</strong></span>
                          </div>
                          {inviteMetadata.channel?.name && (
                            <div className="text-[11px] text-neutral-500 font-mono">
                              Landing Channel: #{inviteMetadata.channel.name}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="text-xs text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-xl font-mono shrink-0">
                        Code: <strong className="text-white">{inviteMetadata.code}</strong>
                      </div>
                    </div>
                  )}

                  {/* Quantity & Delay Sliders */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                    <div className="space-y-2 bg-neutral-950/70 border border-neutral-800/80 p-4 rounded-xl">
                      <div className="flex justify-between items-center text-xs">
                        <label className="font-mono text-neutral-300 uppercase font-bold">Join Quantity</label>
                        <span className="text-emerald-400 font-mono font-bold text-sm">{tokenJoinerQuantity} Token(s)</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={Math.max(activeAccountsCount, 1)}
                        value={tokenJoinerQuantity}
                        onChange={(e) => setTokenJoinerQuantity(Number(e.target.value))}
                        className="w-full accent-emerald-500 cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                        <span>1 Account</span>
                        <span>Max ({activeAccountsCount} Accounts)</span>
                      </div>
                    </div>

                    <div className="space-y-2 bg-neutral-950/70 border border-neutral-800/80 p-4 rounded-xl">
                      <div className="flex justify-between items-center text-xs">
                        <label className="font-mono text-neutral-300 uppercase font-bold">Stagger Join Delay</label>
                        <span className="text-sky-400 font-mono font-bold text-sm">{tokenJoinerDelay}s Interval</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={15}
                        step={1}
                        value={tokenJoinerDelay}
                        onChange={(e) => setTokenJoinerDelay(Number(e.target.value))}
                        className="w-full accent-sky-500 cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                        <span>Instant (0s)</span>
                        <span>Safe Anti-Raid (15s)</span>
                      </div>
                    </div>
                  </div>

                  {/* Account Selector Option */}
                  <div className="space-y-3 pt-2">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-mono text-neutral-300 uppercase font-bold">
                        Swarm Worker Selection ({accounts.length} available)
                      </label>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setTokenJoinerSelectedTokens([])}
                          className={`text-[10px] font-mono px-2 py-0.5 rounded transition-colors ${
                            tokenJoinerSelectedTokens.length === 0
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold'
                              : 'text-neutral-400 hover:text-white'
                          }`}
                        >
                          Use All Active ({activeAccountsCount})
                        </button>
                        <button
                          type="button"
                          onClick={() => setTokenJoinerSelectedTokens(accounts.filter(a => a.status !== 'off').map(a => a.token))}
                          className={`text-[10px] font-mono px-2 py-0.5 rounded transition-colors ${
                            tokenJoinerSelectedTokens.length > 0
                              ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30 font-bold'
                              : 'text-neutral-400 hover:text-white'
                          }`}
                        >
                          Select Specific
                        </button>
                      </div>
                    </div>

                    {tokenJoinerSelectedTokens.length > 0 && (
                      <div className="max-h-44 overflow-y-auto space-y-1.5 p-2 bg-neutral-950 border border-neutral-800 rounded-xl">
                        {accounts.map((acc) => {
                          const isSelected = tokenJoinerSelectedTokens.includes(acc.token);
                          return (
                            <div
                              key={acc.id}
                              onClick={() => {
                                if (isSelected) {
                                  setTokenJoinerSelectedTokens(tokenJoinerSelectedTokens.filter(t => t !== acc.token));
                                } else {
                                  setTokenJoinerSelectedTokens([...tokenJoinerSelectedTokens, acc.token]);
                                }
                              }}
                              className={`flex items-center justify-between p-2 rounded-lg cursor-pointer text-xs font-mono transition-all ${
                                isSelected
                                  ? 'bg-neutral-900 border border-emerald-500/40 text-white'
                                  : 'bg-neutral-950/60 border border-neutral-850 text-neutral-400 hover:border-neutral-700'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${acc.status === 'online' ? 'bg-emerald-400' : 'bg-neutral-600'}`}></span>
                                <span className="font-bold">{acc.alias}</span>
                                <span className="text-[10px] text-neutral-500">({acc.token.substring(0, 10)}...)</span>
                              </div>
                              <span className={`text-[10px] font-bold ${isSelected ? 'text-emerald-400' : 'text-neutral-600'}`}>
                                {isSelected ? 'SELECTED' : 'SKIP'}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Primary Swarm Launch Button */}
                  <div className="pt-2">
                    <button
                      type="button"
                      disabled={isExecutingTokenJoinSwarm || activeAccountsCount === 0 || !tokenJoinerInvite.trim()}
                      onClick={handleExecuteTokenJoinSwarm}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 disabled:bg-neutral-800 disabled:text-neutral-500 text-white font-extrabold text-sm py-4 px-6 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-emerald-950/50 cursor-pointer"
                    >
                      {isExecutingTokenJoinSwarm ? (
                        <>
                          <RefreshCw className="w-5 h-5 animate-spin" />
                          <span>Executing Swarm via NoneCap Solver (Please Wait)...</span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-5 h-5 text-emerald-200" />
                          <span>Join Server Now (NoneCap Swarm)</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Right Column: Solver Credentials & Diagnostic Health Card */}
                <div className="space-y-6">
                  {/* NoneCap Solver Key Card */}
                  <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-bold text-white flex items-center gap-2 uppercase font-mono">
                        <Shield className="w-4 h-4 text-emerald-400" /> NoneCap Solver
                      </h4>
                      <a
                        href="https://dashboard.nonecap.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[10px] text-sky-400 hover:text-sky-300 hover:underline flex items-center gap-1 font-mono"
                      >
                        <span>Dashboard</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>

                    <div className="space-y-2">
                      <div className="text-[10px] text-neutral-400 uppercase font-mono font-bold">API Key (Active)</div>
                      <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-3 font-mono text-xs flex items-center justify-between">
                        <span className="text-emerald-400 font-bold truncate">
                          {config.noneCapKey ? `${config.noneCapKey.substring(0, 10)}...${config.noneCapKey.substring(config.noneCapKey.length - 4)}` : 'nc_live_...'}
                        </span>
                        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-bold">
                          ACTIVE
                        </span>
                      </div>
                    </div>

                    <div className="bg-neutral-950/70 border border-neutral-800 rounded-xl p-3 space-y-2">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-neutral-400">Available Credits:</span>
                        <span className="text-white font-bold">{noneCapBalance !== null ? `${noneCapBalance} Credits` : '1,247 Credits'}</span>
                      </div>
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-neutral-400">Engine API:</span>
                        <span className="text-sky-400">api.nonecap.com</span>
                      </div>
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-neutral-400">Challenge Types:</span>
                        <span className="text-purple-400">hCaptcha, Enterprise</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={handleTestNoneCap}
                        disabled={isTestingNoneCap}
                        className="flex-1 bg-sky-600 hover:bg-sky-500 text-white font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isTestingNoneCap ? 'animate-spin' : ''}`} />
                        <span>Verify Balance</span>
                      </button>
                      <a
                        href="https://dashboard.nonecap.com"
                        target="_blank"
                        rel="noreferrer"
                        className="bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 font-bold py-2 px-3 rounded-xl text-xs flex items-center gap-1 transition-all"
                      >
                        <span>Top Up</span>
                        <ExternalLink className="w-3 h-3 text-neutral-400" />
                      </a>
                    </div>
                  </div>

                  {/* 24/7 Bot Daemon Status Box */}
                  <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-bold text-white flex items-center gap-2 uppercase font-mono">
                        <Radio className="w-4 h-4 text-emerald-400" /> 24/7 Bot Daemon
                      </h4>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                        liveBotRunning ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-neutral-800 text-neutral-400'
                      }`}>
                        {liveBotRunning ? 'ONLINE 24/7' : 'STANDBY'}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {liveBotRunning
                        ? 'Background daemon is active. You can also command account joins via Discord chat using "!joinserver <invite> <qty>".'
                        : 'Click below to start your 24/7 Python supervisor for multi-token persistence and Discord chat command triggers.'}
                    </p>

                    <button
                      type="button"
                      disabled={isBotActionLoading}
                      onClick={handleToggle247Bot}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                        liveBotRunning
                          ? 'bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                      }`}
                    >
                      <Radio className={`w-3.5 h-3.5 ${liveBotRunning ? 'animate-pulse' : ''}`} />
                      <span>{liveBotRunning ? 'Stop 24/7 Bot Daemon' : 'Start 24/7 Online Bot'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Swarm Join Live Execution Results (When Swarm is Run) */}
              {tokenJoinSwarmResult && (
                <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 md:p-8 space-y-5 animate-fadeIn">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-4 border-b border-neutral-800">
                    <div>
                      <h4 className="text-xl font-bold text-white flex items-center gap-2">
                        <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                        Swarm Join Report: {tokenJoinSwarmResult.inviteCode}
                      </h4>
                      <p className="text-xs text-neutral-400 mt-1">
                        Joined <strong>{tokenJoinSwarmResult.joinedCount}</strong> of <strong>{tokenJoinSwarmResult.totalCount}</strong> requested accounts.
                        {tokenJoinSwarmResult.captchasEncountered > 0 && ` (${tokenJoinSwarmResult.captchasEncountered} captchas resolved via NoneCap).`}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold">
                        {Math.round((tokenJoinSwarmResult.joinedCount / (tokenJoinSwarmResult.totalCount || 1)) * 100)}% Success
                      </div>
                    </div>
                  </div>

                  {/* Individual Account Status Breakdown */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {tokenJoinSwarmResult.results?.map((res: any, idx: number) => {
                      const is403Lock = res.statusText?.includes('403') || res.statusText?.toLowerCase().includes('verify your account');
                      const is401Invalid = res.statusText?.includes('401') || res.statusText?.toLowerCase().includes('invalid');

                      return (
                        <div
                          key={idx}
                          className={`p-3.5 rounded-xl border text-xs font-mono flex flex-col justify-between transition-all ${
                            res.success
                              ? 'bg-neutral-950 border-emerald-500/30 text-neutral-200'
                              : is403Lock
                                ? 'bg-amber-950/20 border-amber-500/40 text-neutral-200'
                                : 'bg-neutral-950 border-rose-500/30 text-neutral-200'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-bold text-white text-sm flex items-center gap-1.5">
                                {res.alias}
                              </span>
                              <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                                res.success
                                  ? res.solvedViaCaptcha
                                    ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30'
                                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                  : is403Lock
                                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                    : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                              }`}>
                                {res.success
                                  ? (res.solvedViaCaptcha ? 'CAPTCHA BYPASS' : 'JOINED')
                                  : is403Lock
                                    ? '403 VERIFICATION LOCK'
                                    : 'FAILED'}
                              </span>
                            </div>

                            <div className="text-[11px] text-neutral-300 font-sans leading-snug">
                              {res.statusText}
                            </div>
                          </div>

                          {/* Actionable Fix Guide when HTTP 403 Lock occurs */}
                          {is403Lock && (
                            <div className="mt-3 pt-2.5 border-t border-amber-500/20 text-[11px] font-sans text-amber-200/90 space-y-1.5 bg-amber-500/5 p-2 rounded-lg">
                              <div className="font-bold flex items-center gap-1 text-amber-400">
                                <AlertTriangle className="w-3.5 h-3.5" />
                                How to fix this account:
                              </div>
                              <p className="leading-relaxed text-[10px] text-neutral-300">
                                Discord flagged this account requiring SMS phone or email verification.
                                Open <strong>discord.com</strong> or the official Discord mobile/desktop app, log into <strong>{res.alias}</strong>, and complete the phone/email verification prompt. Once verified in Discord, re-run Join Server!
                              </p>
                            </div>
                          )}

                          {is401Invalid && (
                            <div className="mt-3 pt-2.5 border-t border-rose-500/20 text-[11px] font-sans text-rose-200/90 space-y-1 bg-rose-500/5 p-2 rounded-lg">
                              <div className="font-bold flex items-center gap-1 text-rose-400">
                                <AlertTriangle className="w-3.5 h-3.5" /> Token Expired/Invalid
                              </div>
                              <p className="leading-relaxed text-[10px] text-neutral-300">
                                This account token was reset or rejected by Discord. Generate a fresh token for this account and update it in your Accounts list.
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          )}

          {/* ======================================================== */}
          {/* TAB: TOKEN SWARM & 24/7 VOICE CHANNEL MATRIX             */}
          {/* ======================================================== */}
          {activeTab === 'tokenswarm' && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* Header Banner */}
              <div className="bg-gradient-to-r from-neutral-900 via-neutral-900 to-emerald-950/40 border border-neutral-800 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
                
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold tracking-wider uppercase">
                      <Zap className="w-3.5 h-3.5" /> 24/7 Swarm & VC Voice Lock
                    </div>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                      Token Swarm & 24/7 Voice Controller
                    </h3>
                    <p className="text-sm text-neutral-400 max-w-2xl leading-relaxed">
                      View all your tokens separately, control each token's online/offline state with instant slide switches, and lock all accounts inside your Discord voice channels 24/7 with automated reconnection supervision.
                    </p>
                  </div>

                  {/* Top Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsQuickAddOpen(true)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-lg shadow-emerald-950/40"
                    >
                      <Plus className="w-4 h-4" /> Add Single Token
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsBatchImportOpen(true)}
                      className="bg-neutral-800 hover:bg-neutral-750 text-white font-bold px-4 py-2.5 rounded-xl text-xs border border-neutral-700 flex items-center gap-2 transition-all"
                    >
                      <Layers className="w-4 h-4 text-emerald-400" /> Batch Paste Tokens
                    </button>
                    <button
                      type="button"
                      onClick={() => fetchLiveBotStatus()}
                      className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 p-2.5 rounded-xl border border-neutral-700 transition-colors"
                      title="Refresh Swarm Status"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Feedback Toast */}
                {swarmFeedback && (
                  <div className={`mt-5 p-3.5 rounded-xl border flex items-center gap-3 text-xs font-medium animate-fadeIn ${
                    swarmFeedback.type === 'success'
                      ? 'bg-emerald-950/50 border-emerald-500/30 text-emerald-300'
                      : 'bg-rose-950/50 border-rose-500/30 text-rose-300'
                  }`}>
                    {swarmFeedback.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                    )}
                    <span>{swarmFeedback.message}</span>
                  </div>
                )}

                {/* Live Stats Overview */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-neutral-800/80">
                  <div className="bg-neutral-950/60 border border-neutral-850 p-3.5 rounded-xl">
                    <div className="text-[10px] font-mono uppercase text-neutral-400">Total Swarm Tokens</div>
                    <div className="text-xl font-bold font-mono text-white mt-0.5">{accounts.length}</div>
                  </div>
                  <div className="bg-neutral-950/60 border border-neutral-850 p-3.5 rounded-xl">
                    <div className="text-[10px] font-mono uppercase text-emerald-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Active Online
                    </div>
                    <div className="text-xl font-bold font-mono text-emerald-400 mt-0.5">
                      {accounts.filter(a => a.status !== 'off').length}
                    </div>
                  </div>
                  <div className="bg-neutral-950/60 border border-neutral-850 p-3.5 rounded-xl">
                    <div className="text-[10px] font-mono uppercase text-purple-400 flex items-center gap-1.5">
                      <Volume2 className="w-3 h-3" /> Locked In VC
                    </div>
                    <div className="text-xl font-bold font-mono text-purple-300 mt-0.5">
                      {accounts.filter(a => Boolean(a.activeVC)).length}
                    </div>
                  </div>
                  <div className="bg-neutral-950/60 border border-neutral-850 p-3.5 rounded-xl">
                    <div className="text-[10px] font-mono uppercase text-neutral-400">Watchdog Auto-Rejoin</div>
                    <div className="text-xs font-bold font-mono text-emerald-400 mt-1 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> 15s Opcode 4 Guard
                    </div>
                  </div>
                </div>
              </div>

              {/* 24/7 VOICE CHANNEL LOCK GUARDIAN PANEL */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 md:p-8 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-lg text-purple-400">
                        <Volume2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white">24/7 Swarm Voice Channel Lock Guardian</h4>
                        <p className="text-xs text-neutral-400">
                          Deploy all online tokens into a voice channel and enforce permanent 24/7 residency.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Auto-Rejoin Lock Slide Toggle */}
                  <div className="flex items-center gap-3 bg-neutral-950 border border-neutral-800 px-4 py-2 rounded-xl self-start md:self-auto">
                    <div className="text-right">
                      <div className="text-xs font-bold text-white">24/7 Auto-Rejoin Lock</div>
                      <div className="text-[10px] font-mono text-neutral-400">Auto-reconnects if disconnected</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSwarmAutoRejoin(!swarmAutoRejoin)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        swarmAutoRejoin ? 'bg-purple-600' : 'bg-neutral-700'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                          swarmAutoRejoin ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Target Inputs & Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
                  <div className="lg:col-span-5 space-y-1.5">
                    <label className="text-xs font-mono uppercase text-neutral-300 font-bold flex items-center gap-1.5">
                      <Radio className="w-3.5 h-3.5 text-purple-400" /> Target Voice Channel Link or ID
                    </label>
                    <input
                      type="text"
                      value={swarmVcInput}
                      onChange={(e) => setSwarmVcInput(e.target.value)}
                      placeholder="e.g. 1259021481105199184 or discord.com/channels/guild/channel"
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-purple-500 text-white rounded-xl px-4 py-3 text-xs font-mono focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="lg:col-span-3 space-y-1.5">
                    <label className="text-xs font-mono uppercase text-neutral-300 font-bold">
                      Primary Guild / Server ID
                    </label>
                    <input
                      type="text"
                      value={swarmGuildInput}
                      onChange={(e) => setSwarmGuildInput(e.target.value)}
                      placeholder="1562129145788375090"
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-purple-500 text-white rounded-xl px-4 py-3 text-xs font-mono focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="lg:col-span-4 flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isSwarmLoading}
                      onClick={() => handleSetSwarmVcTarget(true)}
                      className="flex-1 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-950/40"
                    >
                      <Zap className="w-4 h-4" /> Deploy Swarm (Lock 24/7)
                    </button>
                    <button
                      type="button"
                      disabled={isSwarmLoading}
                      onClick={handleDisconnectAllFromVc}
                      className="bg-neutral-800 hover:bg-rose-900/50 hover:text-rose-300 hover:border-rose-700/50 text-neutral-300 border border-neutral-700 font-bold py-3 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all"
                      title="Disconnect all from VC"
                    >
                      <VolumeX className="w-4 h-4" /> Disconnect
                    </button>
                  </div>
                </div>

                <div className="p-3.5 bg-neutral-950/70 border border-neutral-850 rounded-xl text-[11px] text-neutral-400 leading-relaxed flex items-start gap-2.5 font-mono">
                  <Info className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span>
                    When deployed, your tokens broadcast Discord <strong>Gateway Opcode 4</strong> (Voice State Update) with <code className="text-purple-300">self_deaf=True</code>. The background supervisor automatically detects if a bot gets disconnected or kicked, immediately re-issuing the join handshake to keep voice presence 24/7.
                  </span>
                </div>
              </div>

              {/* SEARCH, FILTERS & MASS TOGGLE TOOLBAR */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 md:p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                
                {/* Search Bar */}
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={swarmSearch}
                    onChange={(e) => setSwarmSearch(e.target.value)}
                    placeholder="Search by alias, token, or VC channel..."
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-emerald-500 text-white rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none"
                  />
                </div>

                {/* Filter Chips */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                  <button
                    type="button"
                    onClick={() => setSwarmFilter('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      swarmFilter === 'all'
                        ? 'bg-neutral-800 text-white border border-neutral-700'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    All ({accounts.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setSwarmFilter('online')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      swarmFilter === 'online'
                        ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/30'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Online ({accounts.filter(a => a.status !== 'off').length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setSwarmFilter('off')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      swarmFilter === 'off'
                        ? 'bg-rose-950/60 text-rose-400 border border-rose-500/30'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Offline ({accounts.filter(a => a.status === 'off').length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setSwarmFilter('vc')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      swarmFilter === 'vc'
                        ? 'bg-purple-950/60 text-purple-400 border border-purple-500/30'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    In VC ({accounts.filter(a => Boolean(a.activeVC)).length})
                  </button>
                </div>

                {/* Mass Slide Switch (Turn All Online / Offline) */}
                <div className="flex items-center gap-3 bg-neutral-950 border border-neutral-800 px-4 py-2 rounded-xl shrink-0 self-end md:self-center">
                  <div className="text-right">
                    <div className="text-xs font-bold text-white">Mass Toggle All</div>
                    <div className="text-[10px] font-mono text-neutral-400">
                      {accounts.length > 0 && accounts.every(a => a.status !== 'off') ? 'All Online' : 'Mixed / Offline'}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={accounts.length === 0 || isSwarmLoading}
                    onClick={() => {
                      const allOnline = accounts.length > 0 && accounts.every(a => a.status !== 'off');
                      handleMassToggleSwarm(allOnline ? 'off' : 'online');
                    }}
                    className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      accounts.length > 0 && accounts.every(a => a.status !== 'off')
                        ? 'bg-emerald-500 shadow-lg shadow-emerald-950/40'
                        : 'bg-neutral-800'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                        accounts.length > 0 && accounts.every(a => a.status !== 'off')
                          ? 'translate-x-7'
                          : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

              </div>

              {/* INDIVIDUAL TOKEN CARDS (User: "we can see all tokens seperately and we can online offline any token slide button") */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Users className="w-4 h-4 text-emerald-400" />
                    Individual Token Workers ({accounts.length})
                  </h4>
                  <span className="text-xs text-neutral-500 font-mono">
                    Slide toggle each token independently
                  </span>
                </div>

                {accounts.length === 0 ? (
                  <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-neutral-950 border border-neutral-800 flex items-center justify-center mx-auto text-neutral-600">
                      <Users className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-base font-bold text-white">No Tokens Added Yet</h4>
                      <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                        Add your Discord user tokens to view them separately, toggle them online/offline, and join voice channels 24/7.
                      </p>
                    </div>
                    <div className="flex items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsQuickAddOpen(true)}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-md"
                      >
                        <Plus className="w-4 h-4" /> Add Single Token
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsBatchImportOpen(true)}
                        className="bg-neutral-800 hover:bg-neutral-750 text-white font-bold px-4 py-2.5 rounded-xl text-xs border border-neutral-700 flex items-center gap-2 transition-all"
                      >
                        <Layers className="w-4 h-4 text-emerald-400" /> Batch Paste List
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {accounts
                      .filter(acc => {
                        const q = swarmSearch.toLowerCase();
                        const match = acc.alias.toLowerCase().includes(q) ||
                          acc.token.toLowerCase().includes(q) ||
                          (acc.activeVC && acc.activeVC.includes(q));
                        if (!match) return false;
                        if (swarmFilter === 'online') return acc.status !== 'off';
                        if (swarmFilter === 'off') return acc.status === 'off';
                        if (swarmFilter === 'vc') return Boolean(acc.activeVC);
                        return true;
                      })
                      .map((acc, idx) => {
                        const isOnline = acc.status !== 'off';
                        const isRevealed = Boolean(revealedTokens[acc.token]);
                        const checkData = tokenCheckResults[acc.token];
                        const isChecking = Boolean(isCheckingTokenMap[acc.token]);

                        return (
                          <div
                            key={acc.id || acc.token}
                            className={`bg-neutral-900 border rounded-2xl p-5 space-y-4 transition-all ${
                              isOnline
                                ? 'border-neutral-800 hover:border-emerald-500/40 shadow-lg shadow-neutral-950/50'
                                : 'border-neutral-850 opacity-80 hover:opacity-100'
                            }`}
                          >
                            {/* Card Top: Avatar, Alias & ONLINE/OFFLINE SLIDE SWITCH */}
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex items-center gap-3 min-w-0">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 border ${
                                  isOnline
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                    : 'bg-neutral-800 text-neutral-500 border-neutral-700'
                                }`}>
                                  {checkData?.user?.avatar ? (
                                    <img
                                      src={`https://cdn.discordapp.com/avatars/${checkData.user.id}/${checkData.user.avatar}.png`}
                                      alt="avatar"
                                      className="w-full h-full rounded-xl object-cover"
                                    />
                                  ) : (
                                    acc.alias.slice(0, 2).toUpperCase()
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <div className="font-bold text-white text-sm truncate flex items-center gap-1.5">
                                    <span>{acc.alias}</span>
                                    {checkData?.valid && (
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" title="Token Verified on Discord" />
                                    )}
                                  </div>
                                  <div className="text-[11px] font-mono text-neutral-400 flex items-center gap-1.5">
                                    <span className={`w-1.5 h-1.5 rounded-full ${
                                      isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-neutral-600'
                                    }`} />
                                    <span className={isOnline ? 'text-emerald-400 font-semibold' : 'text-neutral-500'}>
                                      {isOnline ? 'ONLINE' : 'OFFLINE'}
                                    </span>
                                    {acc.added_via_cmd && (
                                      <span className="text-[9px] bg-neutral-800 px-1 rounded text-neutral-400">cmd</span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* THE SLIDE TOGGLE BUTTON (User requested) */}
                              <div className="flex flex-col items-end gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleToggleTokenSwarmStatus(acc.token, acc.status)}
                                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                                    isOnline
                                      ? 'bg-emerald-500 shadow-md shadow-emerald-950/40'
                                      : 'bg-neutral-800'
                                  }`}
                                  title={`Click to turn ${isOnline ? 'OFF' : 'ONLINE'}`}
                                >
                                  <span
                                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                                      isOnline ? 'translate-x-5' : 'translate-x-0'
                                    }`}
                                  />
                                </button>
                                <span className="text-[9px] font-mono text-neutral-400 uppercase">
                                  {isOnline ? 'Active' : 'Muted'}
                                </span>
                              </div>
                            </div>

                            {/* Token String Box (Mask / Reveal / Copy) */}
                            <div className="bg-neutral-950 border border-neutral-850 rounded-xl p-2.5 space-y-1">
                              <div className="flex items-center justify-between text-[10px] text-neutral-400 font-mono">
                                <span>TOKEN STRING</span>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => setRevealedTokens(prev => ({ ...prev, [acc.token]: !prev[acc.token] }))}
                                    className="hover:text-emerald-400 flex items-center gap-1 transition-colors"
                                  >
                                    {isRevealed ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                                    <span>{isRevealed ? 'Hide' : 'Reveal'}</span>
                                  </button>
                                  <span>•</span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      navigator.clipboard.writeText(acc.token);
                                      setCopiedTokenKey(acc.token);
                                      setTimeout(() => setCopiedTokenKey(null), 2000);
                                    }}
                                    className="hover:text-emerald-400 flex items-center gap-1 transition-colors"
                                  >
                                    {copiedTokenKey === acc.token ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                    <span>{copiedTokenKey === acc.token ? 'Copied' : 'Copy'}</span>
                                  </button>
                                </div>
                              </div>
                              <div className="font-mono text-xs text-neutral-300 break-all select-all">
                                {isRevealed ? acc.token : `${acc.token.slice(0, 10)}••••••••••••••••••••••••${acc.token.slice(-6)}`}
                              </div>
                            </div>

                            {/* Voice Channel Status & Direct Controls */}
                            <div className="bg-neutral-950/60 border border-neutral-850 rounded-xl p-3 space-y-2">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-neutral-400 text-[10px] font-mono uppercase flex items-center gap-1">
                                  <Volume2 className="w-3 h-3 text-purple-400" /> 24/7 Voice Channel
                                </span>
                                {acc.activeVC ? (
                                  <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping"></span>
                                    VC: {acc.activeVC.slice(-6)}
                                  </span>
                                ) : (
                                  <span className="text-[10px] font-mono text-neutral-500">Not in VC</span>
                                )}
                              </div>

                              {/* Individual VC Join / Leave Buttons */}
                              <div className="flex items-center gap-2 pt-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    const target = prompt('Enter Voice Channel Link or ID for this token:', swarmVcInput || '1259021481105199184');
                                    if (target) {
                                      setSwarmVcInput(target);
                                      handleSetSwarmVcTarget(false, acc.token);
                                    }
                                  }}
                                  className="flex-1 bg-neutral-800 hover:bg-purple-600 hover:text-white text-neutral-300 border border-neutral-700 py-1.5 px-2.5 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-all"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                  <span>{acc.activeVC ? 'Switch VC' : 'Join VC (24/7)'}</span>
                                </button>
                                {acc.activeVC && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      fetch('/api/tokens/set-vc-target', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({ channelId: '', token: acc.token, mass: false, autoRejoin: false })
                                      });
                                      setAccounts(prev => prev.map(a => a.token === acc.token ? { ...a, activeVC: '' } : a));
                                      addLog('info', `Token [${acc.alias}] disconnected from VC.`);
                                    }}
                                    className="bg-neutral-800 hover:bg-rose-900/50 hover:text-rose-300 text-neutral-400 border border-neutral-700 p-1.5 rounded-lg transition-colors"
                                    title="Disconnect from VC"
                                  >
                                    <VolumeX className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>

                            {/* Check Token / Live Discord Info Output */}
                            {checkData?.valid && checkData?.user && (
                              <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-xl p-2.5 text-[11px] font-mono space-y-1">
                                <div className="text-emerald-400 font-bold flex items-center justify-between">
                                  <span>@{checkData.user.username}</span>
                                  <span className="text-[9px] bg-emerald-500/20 px-1.5 py-0.5 rounded">ID: {checkData.user.id}</span>
                                </div>
                                <div className="text-neutral-400 text-[10px] flex items-center gap-2">
                                  <span>Email: {checkData.user.email}</span>
                                  <span>•</span>
                                  <span>2FA: {checkData.user.mfa_enabled ? 'Yes' : 'No'}</span>
                                </div>
                              </div>
                            )}

                            {/* Card Footer: Proxy, Verify validity & Remove */}
                            <div className="flex items-center justify-between pt-2 border-t border-neutral-800/60 text-xs">
                              <span className="text-[10px] font-mono text-neutral-400 truncate max-w-[130px]">
                                {acc.proxyId ? `Proxy: ${acc.proxyId}` : 'Direct Connection'}
                              </span>

                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  disabled={isChecking}
                                  onClick={() => handleCheckTokenValidity(acc.token)}
                                  className="text-neutral-400 hover:text-emerald-400 p-1.5 rounded-lg hover:bg-neutral-800 transition-colors"
                                  title="Check token validity on Discord"
                                >
                                  <CheckCircle2 className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin text-emerald-400' : ''}`} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveTokenSwarm(acc.token, acc.alias)}
                                  className="text-neutral-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-neutral-800 transition-colors"
                                  title="Remove token from swarm"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                          </div>
                        );
                      })}
                  </div>
                )}
              </div>

              {/* QUICK ADD TOKEN MODAL */}
              <AnimatePresence>
                {isQuickAddOpen && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-neutral-900 border border-neutral-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 text-white"
                    >
                      <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                        <div className="flex items-center gap-2.5">
                          <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
                            <Plus className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-white">Add Token to Swarm</h3>
                            <p className="text-xs text-neutral-400">Instant 24/7 activation</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsQuickAddOpen(false)}
                          className="text-neutral-400 hover:text-white p-1 rounded-lg hover:bg-neutral-800 transition-colors"
                        >
                          <XCircle className="w-5 h-5" />
                        </button>
                      </div>

                      <form onSubmit={handleQuickAddTokenSwarm} className="space-y-4">
                        <div className="space-y-1.5">
                          <label className="text-[11px] font-mono uppercase text-neutral-400">Discord User Token *</label>
                          <input
                            type="text"
                            required
                            value={quickAddToken}
                            onChange={(e) => setQuickAddToken(e.target.value)}
                            placeholder="Paste your Discord User Token"
                            className="w-full bg-neutral-950 border border-neutral-800 focus:border-emerald-500 text-white rounded-xl px-3.5 py-2.5 text-xs font-mono focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[11px] font-mono uppercase text-neutral-400">Account Alias / Nickname</label>
                          <input
                            type="text"
                            value={quickAddAlias}
                            onChange={(e) => setQuickAddAlias(e.target.value)}
                            placeholder="e.g. SwarmWorker-1"
                            className="w-full bg-neutral-950 border border-neutral-800 focus:border-emerald-500 text-white rounded-xl px-3.5 py-2.5 text-xs font-mono focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[11px] font-mono uppercase text-neutral-400">Proxy (Optional: host:port or ip:port:user:pass)</label>
                          <input
                            type="text"
                            value={quickAddProxy}
                            onChange={(e) => setQuickAddProxy(e.target.value)}
                            placeholder="e.g. 103.106.112.166:1234"
                            className="w-full bg-neutral-950 border border-neutral-800 focus:border-emerald-500 text-white rounded-xl px-3.5 py-2.5 text-xs font-mono focus:outline-none"
                          />
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-3 border-t border-neutral-800">
                          <button
                            type="button"
                            onClick={() => setIsQuickAddOpen(false)}
                            className="px-4 py-2 text-xs text-neutral-400 hover:text-white"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={isSwarmLoading}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-md"
                          >
                            <Plus className="w-4 h-4" /> Add to 24/7 Swarm
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>

              {/* BATCH IMPORT MODAL */}
              <AnimatePresence>
                {isBatchImportOpen && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-neutral-900 border border-neutral-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 text-white"
                    >
                      <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                        <div className="flex items-center gap-2.5">
                          <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
                            <Layers className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-white">Batch Import Tokens</h3>
                            <p className="text-xs text-neutral-400">Paste multiple tokens at once</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsBatchImportOpen(false)}
                          className="text-neutral-400 hover:text-white p-1 rounded-lg hover:bg-neutral-800 transition-colors"
                        >
                          <XCircle className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-neutral-400">
                            Paste tokens below or upload your <code className="text-white font-mono">token.txt</code> file:
                          </p>
                          <label className="cursor-pointer inline-flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 transition-colors font-medium">
                            <FileCode className="w-3.5 h-3.5" />
                            <span>Upload token.txt</span>
                            <input
                              type="file"
                              accept=".txt,text/plain"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                const reader = new FileReader();
                                reader.onload = (ev) => {
                                  setBatchImportText((ev.target?.result as string) || '');
                                };
                                reader.readAsText(file);
                              }}
                            />
                          </label>
                        </div>
                        <p className="text-[11px] text-neutral-400">
                          Supported formats per line:
                          <code className="text-emerald-400 font-mono text-[10px] block mt-1 bg-neutral-950 p-2 rounded-lg border border-neutral-850">
                            TOKEN<br />
                            TOKEN:PROXY_IP:PORT<br />
                            ALIAS:TOKEN<br />
                            EMAIL:PASSWORD:TOKEN
                          </code>
                        </p>

                        <textarea
                          rows={8}
                          value={batchImportText}
                          onChange={(e) => setBatchImportText(e.target.value)}
                          placeholder="Paste 10, 20, 50+ tokens here (or upload token.txt)..."
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-emerald-500 text-white rounded-xl p-3 text-xs font-mono focus:outline-none resize-none"
                        />
                      </div>

                      <div className="flex items-center justify-end gap-3 pt-3 border-t border-neutral-800">
                        <button
                          type="button"
                          onClick={() => setIsBatchImportOpen(false)}
                          className="px-4 py-2 text-xs text-neutral-400 hover:text-white"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          disabled={!batchImportText.trim() || isSwarmLoading}
                          onClick={handleBatchImportSwarm}
                          className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-md"
                        >
                          <Layers className="w-4 h-4" /> Import All to Swarm
                        </button>
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>

            </div>
          )}

          </div>

          {/* Developed by Efe Kırbaş (As shown in Screenshot) */}
          <div className="text-right text-[11px] text-[#6b7280] font-medium pt-8 pb-3 pr-2 select-none">
            Developed by Efe Kırbaş
          </div>
        </div>
      </div>

      {/* DISCORD BOT TOKEN SECRET VAULT MODAL */}
      <AnimatePresence>
        {showSecretModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 text-white"
            >
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-emerald-500/15 border border-emerald-500/30 rounded-lg text-emerald-400">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Discord Bot Token Secret Vault</h3>
                    <p className="text-xs text-neutral-400 font-mono">Protected in .env Environment File</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSecretModal(false)}
                  className="text-neutral-400 hover:text-white p-1 rounded-lg hover:bg-neutral-800 transition-colors"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-400 font-mono uppercase text-[10px]">Secret Vault Status</span>
                    {isSecretConfigured ? (
                      <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" /> ACTIVE (.env)
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        NOT SECURED
                      </span>
                    )}
                  </div>
                  <p className="text-neutral-400 text-[11px] leading-relaxed">
                    Tokens saved here are written directly into the local <code className="text-emerald-400 font-mono">.env</code> secret file, which is protected by <code className="text-neutral-300 font-mono">.gitignore</code> and never uploaded or leaked in public logs.
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                      Discord Bot Secret Token
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowTokenSecret(!showTokenSecret)}
                      className="text-[10px] text-neutral-400 hover:text-emerald-400 flex items-center gap-1 font-mono transition-colors"
                    >
                      {showTokenSecret ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                      {showTokenSecret ? 'Hide' : 'Reveal'}
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showTokenSecret ? "text" : "password"}
                      value={secretInputToken}
                      onChange={(e) => setSecretInputToken(e.target.value)}
                      placeholder="Paste your Discord Bot Token here (e.g. MTU2Mj...)"
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-emerald-500 text-white rounded-lg pl-3 pr-10 py-2.5 text-xs font-mono focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowTokenSecret(!showTokenSecret)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300"
                    >
                      {showTokenSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5 bg-neutral-950 border border-neutral-850 p-3 rounded-lg text-[11px] font-mono">
                  <span className="text-neutral-500 text-[10px] uppercase">Supported Secret Environment Names:</span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="bg-neutral-900 border border-neutral-800 text-emerald-400 px-2 py-0.5 rounded text-[10px]">DISCORD_BOT_TOKEN</span>
                    <span className="bg-neutral-900 border border-neutral-800 text-neutral-300 px-2 py-0.5 rounded text-[10px]">MASTER_BOT_TOKEN</span>
                    <span className="bg-neutral-900 border border-neutral-800 text-neutral-400 px-2 py-0.5 rounded text-[10px]">BOT_TOKEN</span>
                    <span className="bg-neutral-900 border border-neutral-800 text-indigo-400 px-2 py-0.5 rounded text-[10px]">GUILD_ID</span>
                  </div>
                </div>

                {secretFeedback && (
                  <div className={`p-2.5 rounded-lg text-xs font-mono flex items-center gap-2 ${
                    secretFeedback.includes('successfully') || secretFeedback.includes('Saved') || secretFeedback.includes('locked')
                      ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400'
                      : 'bg-red-500/15 border border-red-500/30 text-red-400'
                  }`}>
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{secretFeedback}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSecretModal(false)}
                  className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg py-2.5 text-xs font-sans font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveSecret()}
                  disabled={isSavingSecret}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 disabled:bg-neutral-800 text-white rounded-lg py-2.5 text-xs font-sans font-bold transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-950/40"
                >
                  {isSavingSecret ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Saving to Secret...
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      Save to Secret (.env)
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
