import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster, toast } from 'sonner';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer
} from 'recharts';
import {
  LayoutGrid, Sparkles, LayoutDashboard, Target, Link2, Database, Users, Settings,
  Search, Bell, ChevronDown, Zap, TrendingUp, TrendingDown, AlertTriangle, CheckCircle,
  Clock, DollarSign, MousePointer, BarChart3, FileText, Plus, Download, Share2,
  Calendar, Mail, Shield, CreditCard, Globe, Palette, Key, Activity, ArrowUpRight,
  RefreshCw, X, Edit, Trash2, MoreVertical, Eye, EyeOff, Send, Play, Pause, ChevronRight,
  Image, Sliders, Star, Info, BarChart2, Wifi, AlertCircle, Moon, Sun,
  UserPlus, Lock, LogOut, Building2, Briefcase, ChevronUp, User, Check,
  ShoppingBag, Landmark, Package, Cpu, ArrowRight
} from 'lucide-react';

const LOGIN_API_URL = 'http://192.168.0.33:3000/graphql';

// ═══════════════════════════════════════════════════════════════════════════════
// FACEBOOK CONFIG
// ═══════════════════════════════════════════════════════════════════════════════
const FB_APP_ID = '639937125881782'; // Your Meta App ID
const FB_APP_SECRET = 'e372b2d4136023d3e80522c6c63cf342'; // ⚠️ PASTE YOUR APP SECRET HERE for frontend testing
const FB_REDIRECT_URI = 'http://localhost:5173/'; // Redirects back to current origin



// ═══════════════════════════════════════════════════════════════════════════════
// CLIENT DATA
// ═══════════════════════════════════════════════════════════════════════════════

const CLIENTS = [
  {
    id: 'nova',
    name: 'Nova Sportswear',
    industry: 'eCommerce · Apparel',
    avatar: 'NS',
    color: 'from-blue-500 to-blue-700',
    dotColor: 'bg-blue-500',
    lightBg: 'bg-blue-50',
    lightBorder: 'border-blue-200',
    textColor: 'text-blue-700',
    monthlyBudget: 55000,
    platforms: ['Meta', 'Google', 'TikTok'],
    accountManager: 'Rohan Patel',
    status: 'healthy',
    icon: <ShoppingBag className="w-4 h-4" />,
    retainer: '$8,500/mo',
    since: 'Jan 2023',
  },
  {
    id: 'finedge',
    name: 'FinEdge Capital',
    industry: 'FinTech · B2B',
    avatar: 'FE',
    color: 'from-emerald-500 to-emerald-700',
    dotColor: 'bg-emerald-500',
    lightBg: 'bg-emerald-50',
    lightBorder: 'border-emerald-200',
    textColor: 'text-emerald-700',
    monthlyBudget: 28000,
    platforms: ['Google', 'LinkedIn'],
    accountManager: 'Anitha Singh',
    status: 'warning',
    icon: <Landmark className="w-4 h-4" />,
    retainer: '$5,200/mo',
    since: 'Jun 2023',
  },
  {
    id: 'bloombox',
    name: 'BloomBox',
    industry: 'DTC · Subscription',
    avatar: 'BB',
    color: 'from-pink-500 to-rose-600',
    dotColor: 'bg-pink-500',
    lightBg: 'bg-pink-50',
    lightBorder: 'border-pink-200',
    textColor: 'text-pink-700',
    monthlyBudget: 18000,
    platforms: ['Meta', 'TikTok'],
    accountManager: 'Rohan Patel',
    status: 'healthy',
    icon: <Package className="w-4 h-4" />,
    retainer: '$3,800/mo',
    since: 'Mar 2024',
  },
  {
    id: 'orbit',
    name: 'Orbit SaaS',
    industry: 'Software · B2B',
    avatar: 'OR',
    color: 'from-violet-500 to-indigo-600',
    dotColor: 'bg-violet-500',
    lightBg: 'bg-violet-50',
    lightBorder: 'border-violet-200',
    textColor: 'text-violet-700',
    monthlyBudget: 42000,
    platforms: ['Google', 'LinkedIn'],
    accountManager: 'Dev Team Lead',
    status: 'critical',
    icon: <Cpu className="w-4 h-4" />,
    retainer: '$7,100/mo',
    since: 'Sep 2022',
  },
];

// ═══════════════════════════════════════════════════════════════════════════════
// CAMPAIGNS — keyed by clientId
// ═══════════════════════════════════════════════════════════════════════════════

const ALL_CAMPAIGNS = [
  // Nova Sportswear
  { id: 1, clientId: 'nova', name: 'Summer Sale — Lookalike', channel: 'Meta', spend: 18420, budget: 25000, roas: 5.8, ctr: 2.41, cpm: 12.4, conv: 342, status: 'healthy', change: 12.4, impressions: 1480000, clicks: 35682, frequency: 2.8, active: true },
  { id: 2, clientId: 'nova', name: 'Shopping — Top SKUs', channel: 'Google', spend: 22300, budget: 30000, roas: 6.2, ctr: 3.18, cpm: 8.6, conv: 489, status: 'healthy', change: 8.2, impressions: 2590000, clicks: 82362, frequency: 0, active: true },
  { id: 3, clientId: 'nova', name: 'GenZ Awareness', channel: 'TikTok', spend: 9400, budget: 10000, roas: 4.8, ctr: 1.92, cpm: 5.4, conv: 201, status: 'healthy', change: 15.7, impressions: 1740000, clicks: 33408, frequency: 4.1, active: true },
  // FinEdge Capital
  { id: 4, clientId: 'finedge', name: 'Brand Search — Branded KW', channel: 'Google', spend: 12100, budget: 15000, roas: 3.1, ctr: 4.82, cpm: 6.2, conv: 156, status: 'warning', change: -5.3, impressions: 1950000, clicks: 94020, frequency: 0, active: true },
  { id: 5, clientId: 'finedge', name: 'B2B Lead Gen — APAC', channel: 'LinkedIn', spend: 6200, budget: 8000, roas: 4.1, ctr: 0.64, cpm: 28.5, conv: 89, status: 'warning', change: -3.2, impressions: 217000, clicks: 1389, frequency: 3.2, active: true },
  // BloomBox
  { id: 6, clientId: 'bloombox', name: 'Retargeting — Website Visitors', channel: 'Meta', spend: 8750, budget: 12000, roas: 4.3, ctr: 1.89, cpm: 14.1, conv: 167, status: 'healthy', change: 6.8, impressions: 620000, clicks: 11718, frequency: 3.1, active: true },
  { id: 7, clientId: 'bloombox', name: 'Unboxing UGC — TikTok', channel: 'TikTok', spend: 4900, budget: 6000, roas: 5.2, ctr: 2.44, cpm: 4.8, conv: 138, status: 'healthy', change: 21.3, impressions: 1020000, clicks: 24888, frequency: 3.8, active: true },
  // Orbit SaaS
  { id: 8, clientId: 'orbit', name: 'Retargeting — APAC', channel: 'Meta', spend: 8750, budget: 12000, roas: 2.4, ctr: 0.89, cpm: 18.3, conv: 67, status: 'critical', change: -32.1, impressions: 478000, clicks: 4254, frequency: 6.8, active: true },
  { id: 9, clientId: 'orbit', name: 'Google Search — Trial Signup', channel: 'Google', spend: 14200, budget: 18000, roas: 3.8, ctr: 3.41, cpm: 9.2, conv: 210, status: 'warning', change: -8.4, impressions: 1540000, clicks: 52514, frequency: 0, active: true },
  { id: 10, clientId: 'orbit', name: 'LinkedIn Demand Gen', channel: 'LinkedIn', spend: 9800, budget: 12000, roas: 2.9, ctr: 0.72, cpm: 31.2, conv: 74, status: 'critical', change: -18.6, impressions: 314000, clicks: 2261, frequency: 2.9, active: true },
];

// ═══════════════════════════════════════════════════════════════════════════════
// DASHBOARDS — keyed by clientId
// ═══════════════════════════════════════════════════════════════════════════════

const ALL_DASHBOARDS = [
  // Nova Sportswear
  { id: 1, clientId: 'nova', name: 'Nova — Executive Summary', description: 'High-level overview for Nova stakeholders', widgets: 6, updated: '1 hour ago', schedule: 'Daily 9am', recipients: 3, favorite: true, color: 'from-blue-50 to-blue-100/60' },
  { id: 2, clientId: 'nova', name: 'Nova — Meta Performance', description: 'Facebook & Instagram campaign deep dive', widgets: 12, updated: '2 hours ago', schedule: null, recipients: 0, favorite: false, color: 'from-sky-50 to-blue-50' },
  { id: 3, clientId: 'nova', name: 'Nova — Google Shopping', description: 'Search & Shopping performance tracker', widgets: 10, updated: '3 hours ago', schedule: 'Mon-Fri 8am', recipients: 2, favorite: true, color: 'from-blue-50 to-indigo-50' },
  // FinEdge Capital
  { id: 4, clientId: 'finedge', name: 'FinEdge — Lead Gen Dashboard', description: 'B2B lead quality and pipeline metrics', widgets: 8, updated: '30 min ago', schedule: 'Daily 8am', recipients: 4, favorite: true, color: 'from-emerald-50 to-green-50' },
  { id: 5, clientId: 'finedge', name: 'FinEdge — LinkedIn Analytics', description: 'LinkedIn Ads performance and CPL tracking', widgets: 10, updated: '4 hours ago', schedule: null, recipients: 0, favorite: false, color: 'from-teal-50 to-emerald-50' },
  // BloomBox
  { id: 6, clientId: 'bloombox', name: 'BloomBox — DTC Performance', description: 'Subscription growth and retention metrics', widgets: 9, updated: '45 min ago', schedule: 'Weekly Mon', recipients: 2, favorite: true, color: 'from-pink-50 to-rose-50' },
  { id: 7, clientId: 'bloombox', name: 'BloomBox — TikTok Creative', description: 'UGC and creative performance analysis', widgets: 7, updated: '6 hours ago', schedule: null, recipients: 0, favorite: false, color: 'from-fuchsia-50 to-pink-50' },
  // Orbit SaaS
  { id: 8, clientId: 'orbit', name: 'Orbit — Pipeline Dashboard', description: 'Trial signups and MQL conversion tracking', widgets: 11, updated: '2 hours ago', schedule: 'Daily 9am', recipients: 5, favorite: true, color: 'from-violet-50 to-indigo-50' },
  { id: 9, clientId: 'orbit', name: 'Orbit — APAC Recovery', description: 'APAC retargeting recovery monitoring', widgets: 8, updated: '1 hour ago', schedule: null, recipients: 1, favorite: false, color: 'from-purple-50 to-violet-50' },
  { id: 10, clientId: 'orbit', name: 'Orbit — CAC & ROAS Analysis', description: 'Customer acquisition cost vs ROAS deep dive', widgets: 14, updated: '5 hours ago', schedule: 'Weekly Fri', recipients: 3, favorite: false, color: 'from-indigo-50 to-violet-50' },
];

// ═══════════════════════════════════════════════════════════════════════════════
// CHART DATA
// ═══════════════════════════════════════════════════════════════════════════════

const performanceTrend = [
  { date: 'Apr 1', spend: 8200, roas: 4.1, conv: 142 },
  { date: 'Apr 3', spend: 7800, roas: 4.3, conv: 138 },
  { date: 'Apr 5', spend: 9100, roas: 4.5, conv: 161 },
  { date: 'Apr 7', spend: 8600, roas: 4.2, conv: 155 },
  { date: 'Apr 9', spend: 10200, roas: 4.8, conv: 188 },
  { date: 'Apr 11', spend: 9800, roas: 4.6, conv: 179 },
  { date: 'Apr 13', spend: 11400, roas: 5.1, conv: 210 },
  { date: 'Apr 15', spend: 10900, roas: 4.9, conv: 203 },
  { date: 'Apr 17', spend: 12100, roas: 5.3, conv: 228 },
  { date: 'Apr 19', spend: 11800, roas: 5.0, conv: 218 },
  { date: 'Apr 20', spend: 12600, roas: 5.2, conv: 235 },
];

const platformBarData = [
  { platform: 'Meta', spend: 35920, roas: 4.2, conv: 576, color: '#3b82f6' },
  { platform: 'Google', spend: 48600, roas: 4.5, conv: 855, color: '#22c55e' },
  { platform: 'LinkedIn', spend: 16000, roas: 3.5, conv: 163, color: '#6366f1' },
  { platform: 'TikTok', spend: 14300, roas: 5.0, conv: 339, color: '#ec4899' },
];

const conversionPieData = [
  { name: 'Meta', value: 576, color: '#3b82f6' },
  { name: 'Google', value: 855, color: '#22c55e' },
  { name: 'LinkedIn', value: 163, color: '#6366f1' },
  { name: 'TikTok', value: 339, color: '#ec4899' },
];

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════════

export default function App() {
  const [activeView, setActiveView] = useState('agency');
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [campaigns, setCampaigns] = useState(ALL_CAMPAIGNS);
  const [isSyncing, setIsSyncing] = useState<string | null>(null);
  const [showClientModal, setShowClientModal] = useState(false);
  const [tenantId, setTenantId] = useState<string | null>(localStorage.getItem('tenant_id'));
  const [userId, setUserId] = useState<string | null>(localStorage.getItem('user_id'));
  const [dashboards, setDashboards] = useState(ALL_DASHBOARDS);
  const [selectedCampaign, setSelectedCampaign] = useState<number | null>(null);
  const [selectedDashboard, setSelectedDashboard] = useState<number | null>(null);
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const [showDashboardModal, setShowDashboardModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showClientSwitcher, setShowClientSwitcher] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<any>(null);
  const [campaignFilter, setCampaignFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(4);
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('list');
  const [platformFilter, setPlatformFilter] = useState('all');
  const [isAuthorized, setIsAuthorized] = useState(!!localStorage.getItem('auth_token'));
  const [currentUser, setCurrentUser] = useState(localStorage.getItem('user_email'));
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showPlatformDropdown, setShowPlatformDropdown] = useState(false);
  const [fbAccessToken, setFbAccessToken] = useState<string | null>(localStorage.getItem('fb_access_token'));
  const [adAccountId, setAdAccountId] = useState<string | null>(localStorage.getItem('fb_ad_account_id'));
  const [accountId, setAccountId] = useState<string | null>(localStorage.getItem('fb_account_id'));
  const [adAccountName, setAdAccountName] = useState<string | null>(localStorage.getItem('fb_ad_account_name'));
  const [fbCampaigns, setFbCampaigns] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>(CLIENTS);
  const [masterConnectors, setMasterConnectors] = useState<any[]>([]);

  const activeClient = selectedClientId ? clients.find(c => c.id === selectedClientId) : null;

  // Scope data to selected client (or all)
  const scopedCampaigns = campaigns.filter(c => {
    const clientMatch = !selectedClientId || c.clientId === selectedClientId;
    const statusMatch = campaignFilter === 'all' || c.status === campaignFilter;
    const platformMatch = platformFilter === 'all' || c.channel.toLowerCase() === platformFilter.toLowerCase();
    const searchMatch = !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.channel.toLowerCase().includes(searchQuery.toLowerCase());
    return clientMatch && statusMatch && platformMatch && searchMatch;
  });

  const scopedDashboards = dashboards.filter(d => !selectedClientId || d.clientId === selectedClientId);

  const navItems = [
    { id: 'agency', icon: <Building2 className="w-4 h-4" />, label: 'Agency Overview' },
    { id: 'clients', icon: <Briefcase className="w-4 h-4" />, label: 'Clients', count: clients.length },
    { id: 'ai', icon: <Sparkles className="w-4 h-4" />, label: 'AI Analysis', badge: 'Live' },
    { id: 'dashboards', icon: <LayoutDashboard className="w-4 h-4" />, label: 'Dashboards' },
    { id: 'campaigns', icon: <Target className="w-4 h-4" />, label: 'Campaigns', count: campaigns.filter(c => c.active).length },
    { id: 'analytics', icon: <BarChart3 className="w-4 h-4" />, label: 'Analytics' },
    { id: 'audiences', icon: <Users className="w-4 h-4" />, label: 'Audiences' },
  ];

  const connectItems = [
    { id: 'integrations', icon: <Link2 className="w-4 h-4" />, label: 'Integrations' },
    { id: 'data', icon: <Database className="w-4 h-4" />, label: 'Data Sources' },
    { id: 'reports', icon: <FileText className="w-4 h-4" />, label: 'Reports' },
  ];

  const settingsItems = [
    { id: 'team', icon: <Users className="w-4 h-4" />, label: 'Team' },
    { id: 'settings', icon: <Settings className="w-4 h-4" />, label: 'Workspace' },
  ];

  const goToView = (id: string, closeMenu = false) => {
    setActiveView(id);
    if (id === 'campaigns') { setViewMode('list'); setSelectedCampaign(null); }
    if (id === 'dashboards') setSelectedDashboard(null);
    if (closeMenu) setShowMobileMenu(false);
  };

  const SidebarContent = ({ onClose }: { onClose?: () => void }) => (
    <>
      {/* Logo */}
      <div className="h-14 flex items-center justify-between px-4 border-b border-slate-100 flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center shadow-sm">
            <Zap className="w-3.5 h-3.5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-slate-900">MarketIQ</h1>
            <p className="text-[9px] text-slate-400 font-medium uppercase tracking-widest">by Venpep</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center">
            <X className="w-3.5 h-3.5 text-slate-500" />
          </button>
        )}
      </div>

      {/* Client Context Selector */}
      <div className="px-3 py-2.5 border-b border-slate-100 flex-shrink-0">
        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 px-1">Client Context</p>
        <div className="relative">
          <button
            onClick={() => setShowClientSwitcher(!showClientSwitcher)}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl transition-all text-left border ${activeClient
              ? `${activeClient.lightBg} ${activeClient.lightBorder}`
              : 'bg-slate-50 border-slate-200 hover:border-slate-300'
              }`}
          >
            {activeClient ? (
              <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${activeClient.color} flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0`}>
                {activeClient.avatar[0]}
              </div>
            ) : (
              <div className="w-6 h-6 rounded-lg bg-slate-200 flex items-center justify-center flex-shrink-0">
                <Building2 className="w-3 h-3 text-slate-500" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className={`text-xs font-bold truncate ${activeClient ? activeClient.textColor : 'text-slate-700'}`}>
                {activeClient ? activeClient.name : 'All Clients'}
              </p>
              <p className="text-[10px] text-slate-400 truncate">
                {activeClient ? activeClient.industry : 'Agency-wide view'}
              </p>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 text-slate-400 flex-shrink-0 transition-transform ${showClientSwitcher ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {showClientSwitcher && (
              <motion.div
                initial={{ opacity: 0, y: -4, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden"
              >
                <div className="p-1">
                  <button
                    onClick={() => { setSelectedClientId(null); setShowClientSwitcher(false); }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-colors text-left ${!selectedClientId ? 'bg-slate-900 text-white' : 'hover:bg-slate-50'}`}
                  >
                    <div className="w-6 h-6 rounded-md bg-slate-700 flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-3 h-3 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold">All Clients</p>
                      <p className={`text-[10px] ${!selectedClientId ? 'text-slate-300' : 'text-slate-400'}`}>Agency-wide view</p>
                    </div>
                    {!selectedClientId && <Check className="w-3 h-3" />}
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  {clients.map(client => (
                    <button
                      key={client.id}
                      onClick={() => { setSelectedClientId(client.id); setShowClientSwitcher(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-colors text-left ${selectedClientId === client.id ? 'bg-slate-900 text-white' : 'hover:bg-slate-50'}`}
                    >
                      <div className={`w-6 h-6 rounded-md bg-gradient-to-br ${client.color} flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0`}>
                        {client.avatar[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold truncate">{client.name}</p>
                        <p className={`text-[10px] truncate ${selectedClientId === client.id ? 'text-slate-300' : 'text-slate-400'}`}>{client.industry}</p>
                      </div>
                      {selectedClientId === client.id && <Check className="w-3 h-3 flex-shrink-0" />}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-3 overflow-y-auto space-y-0.5">
        {navItems.map(item => (
          <NavLink
            key={item.id}
            icon={item.icon}
            label={item.label}
            badge={item.badge}
            count={item.count}
            active={activeView === item.id}
            onClick={() => { goToView(item.id); onClose?.(); }}
          />
        ))}
        <div className="pt-4 pb-1 px-2">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Connect</p>
        </div>
        {connectItems.map(item => (
          <NavLink key={item.id} icon={item.icon} label={item.label} active={activeView === item.id} onClick={() => { goToView(item.id); onClose?.(); }} />
        ))}
        <div className="pt-4 pb-1 px-2">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Settings</p>
        </div>
        {settingsItems.map(item => (
          <NavLink key={item.id} icon={item.icon} label={item.label} active={activeView === item.id} onClick={() => { goToView(item.id); onClose?.(); }} />
        ))}
      </nav>

      {/* Agency Footer */}
      <div className="p-3 border-t border-slate-100 flex-shrink-0">
        <div className="flex items-center gap-2.5 px-2 py-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-sm">
            V
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-800 truncate">Venpep Agency</p>
            <p className="text-[10px] text-slate-400">{clients.length} active clients</p>
          </div>
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0"></div>
        </div>
      </div>
    </>
  );

  const fetchGraphQL = async (query: string, variables: any = {}, protected_call: boolean = true) => {
    const token = localStorage.getItem('auth_token');
    const headers: any = { 'Content-Type': 'application/json' };
    if (protected_call && token) headers['Authorization'] = `Bearer ${token}`;

    try {
      const response = await fetch(LOGIN_API_URL, {
        method: 'POST',
        headers,
        body: JSON.stringify({ query, variables }),
      });
      const result = await response.json();
      if (result.errors && result.errors.some((e: any) => e.message === 'Unauthorized')) {
        handleLogout();
        return null;
      }
      return result;
    } catch (err) {
      console.error('GraphQL Error:', err);
      return null;
    }
  };

  const handleLogout = async () => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      await fetchGraphQL(`mutation { logout { success message } }`);
    }
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_email');
    localStorage.removeItem('tenant_id');
    setIsAuthorized(false);
    setCurrentUser(null);
    setTenantId(null);
    toast.success('Logout successfully');
  };

  // Data State
  const [metricsSummary, setMetricsSummary] = useState<any[]>([]);
  const [fabricConnected, setFabricConnected] = useState<boolean | null>(null);

  const loadInitialData = async () => {
    // Check Me
    const meResult = await fetchGraphQL(`query { me { id email role tenant { id } } }`);
    if (meResult?.data?.me) {
      setCurrentUser(meResult.data.me.email);
      const tId = meResult.data.me.tenant?.id;
      const uId = meResult.data.me.id;
      if (tId) { setTenantId(tId); localStorage.setItem('tenant_id', tId); }
      if (uId) { setUserId(uId); localStorage.setItem('user_id', uId); }
    }

    // Check Fabric Connection
    const fabricResult = await fetchGraphQL(`query { testFabricConnection { success message } }`);
    setFabricConnected(fabricResult?.data?.testFabricConnection?.success);

    // Fetch Clients
    const clientsResult = await fetchGraphQL(`
      query GetClients {
        clients {
          id
          name
          slug
          industry
          isActive
        }
      }
    `);
    if (clientsResult?.data?.clients) {
      setClients(clientsResult.data.clients.map((c: any) => ({
        ...enrichClient(c),
        ...CLIENTS.find(ex => ex.id === c.slug || ex.name === c.name)
      })));
    }

    // Fetch Connectors
    const connectorsResult = await fetchGraphQL(`query { connectors { id code name category } }`);
    if (connectorsResult?.data?.connectors) setMasterConnectors(connectorsResult.data.connectors);

    // Fetch Overview
    const overviewResult = await fetchGraphQL(`query { metricsOverview { channel totalSpend totalImpressions totalClicks } }`);
    if (overviewResult?.data?.metricsOverview) setMetricsSummary(overviewResult.data.metricsOverview);

    // Fetch Campaigns
    const campaignsResult = await fetchGraphQL(`query { campaigns { id clientId name status spend clicks impressions channel active } }`);
    if (campaignsResult?.data?.campaigns) {
      setCampaigns(campaignsResult.data.campaigns.map((c: any) => ({
        ...c,
        roas: c.spend > 0 ? (c.clicks * 1.5) / c.spend : 0, // Simplified ROAS mock if not in API
        conv: Math.floor(c.clicks * 0.1)
      })));
    }
  };

  // Fetch initial data
  useEffect(() => {
    if (!isAuthorized) return;
    loadInitialData();
  }, [isAuthorized]);

  const handleCreateClient = async (input: any) => {
    const mutation = `
      mutation CreateClient($input: CreateClientInput!) {
        createClient(input: $input) {
          id
          name
          slug
          industry
          isActive
        }
      }
    `;
    const result = await fetchGraphQL(mutation, { input });
    if (result?.data?.createClient) {
      const newClient = {
        ...enrichClient(result.data.createClient),
        platforms: [], // default for new clients
      };
      setClients(prev => [...prev, newClient]);
      toast.success(`Client "${newClient.name}" created!`);
      setShowClientModal(false);
    } else {
      toast.error('Failed to create client');
    }
  };

  // Handle Facebook OAuth Callback
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');

    if (code && isAuthorized) {
      handleFacebookCallback(code);
      // Clean up URL parameters
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [isAuthorized]);

  const fetchMetaCampaigns = async () => {
    if (!fbAccessToken || !adAccountId) return;

    try {
      const response = await fetch(`https://graph.facebook.com/v18.0/${adAccountId}/campaigns?fields=id,name,status&access_token=${fbAccessToken}`);
      const data = await response.json();

      if (data.data) {
        const mapped = data.data.map((c: any) => ({
          id: c.id,
          name: c.name,
          status: c.status,
          channel: 'Meta Ads',
          spend: 0, // Not requested but needed for UI consistency
          impressions: 0,
          clicks: 0,
          active: c.status === 'ACTIVE'
        }));
        setFbCampaigns(mapped);

        // Also update the main campaigns list
        setCampaigns(prev => {
          const filtered = prev.filter(p => p.channel !== 'Meta Ads');
          return [...filtered, ...mapped];
        });
      }
    } catch (err) {
      console.error('Failed to fetch Meta campaigns:', err);
    }
  };

  useEffect(() => {
    if (fbAccessToken && adAccountId) {
      fetchMetaCampaigns();
    }
  }, [fbAccessToken, adAccountId]);

  const handleFacebookCallback = async (code: string) => {

    const loadingToast = toast.loading('Connecting to Meta Ads (Frontend Mode)...');
    try {
      const pendingClientId = localStorage.getItem('fb_pending_client_id');
      if (!pendingClientId) {
        toast.error('No pending client identified for this connection.', { id: loadingToast });
        return;
      }

      // 1. Exchange Code for Access Token (Directly from Frontend)
      const tokenResponse = await fetch(`https://graph.facebook.com/v18.0/oauth/access_token?client_id=${FB_APP_ID}&client_secret=${FB_APP_SECRET}&redirect_uri=${FB_REDIRECT_URI}&code=${code}`);
      const tokenData = await tokenResponse.json();
      console.log('Access Token:', tokenData);

      if (tokenData.error) {
        toast.error(`Meta Auth Error: ${tokenData.error.message}`, { id: loadingToast });
        return;
      }

      const accessToken = tokenData.access_token;
      console.log('Access Token:', accessToken);
      // 2. Fetch Ad Accounts directly from Meta (including business info)
      const accountsResponse = await fetch(`https://graph.facebook.com/v18.0/me/adaccounts?access_token=${accessToken}&fields=id,account_id,name,business`);
      const accountsData = await accountsResponse.json();

      if (!accountsData.data || accountsData.data.length === 0) {
        toast.error('No Ad Accounts Found for this user.', { id: loadingToast });
        return;
      }

      const primaryAccount = accountsData.data[0];

      // 4. Update State and LocalStorage
      setFbAccessToken(accessToken);
      setAdAccountId(primaryAccount.id);
      setAccountId(primaryAccount.account_id);
      setAdAccountName(primaryAccount.name);

      localStorage.setItem('fb_access_token', accessToken);
      localStorage.setItem('fb_ad_account_id', primaryAccount.id);
      localStorage.setItem('fb_account_id', primaryAccount.account_id);
      localStorage.setItem('fb_ad_account_name', primaryAccount.name);

      // 5. Persist to MIP Backend
      if (pendingClientId) {
        const query = `mutation ConnectConnector($input: ConnectConnectorInput!){ connectConnector(input:$input){ id status clientId } }`;
        const variables = {
          input: {
            clientId: pendingClientId,
            connectorCode: 'FACEBOOK_ADS',
            accountId: primaryAccount.account_id,
            adAccountId: primaryAccount.id,
            accessToken: accessToken,
            refreshToken: null,
            metadata: {
              pageId: null,
              businessId: primaryAccount.business?.id || null
            }
          }
        };

        console.log('Sending ConnectConnector Mutation Variables:', JSON.stringify(variables, null, 2));

        const connectResult = await fetchGraphQL(query, variables);
        console.log('ConnectConnector Response:', connectResult);

        // 4. Handle Response
        if (connectResult?.errors) {
          console.error('GraphQL Errors:', connectResult.errors);
          toast.error("Connection failed!", { id: loadingToast });
          return;
        }

        const data = connectResult?.data?.connectConnector;
        // Check if connection was successful (be lenient with status case)
        if (data && (data.status === "CONNECTED" || data.status === "connected" || data.id)) {
          toast.success("Facebook Ads Connected!", { id: loadingToast });

          // Trigger Sync (Optional background task)
          await fetchGraphQL(`
            mutation SyncClientConnector($clientId: ID!, $connectorCode: String!) {
              syncClientConnector(clientId: $clientId, connectorCode: $connectorCode) { id status }
            }
          `, { clientId: pendingClientId, connectorCode: 'FACEBOOK_ADS' });

        } else {
          console.warn('Connection response status not CONNECTED:', data?.status);
          toast.error("Connection failed!", { id: loadingToast });
        }
      } else {
        // Fallback for offline/frontend testing mode
        toast.success("Facebook Ads Connected (offline)!", { id: loadingToast });
      }

      // Cleanup
      localStorage.removeItem('fb_pending_client_id');
      localStorage.removeItem('fb_tenant_id');
    } catch (err: any) {
      console.error('Network/API failure:', err);
      toast.error("Something went wrong!", { id: loadingToast });
    }
  };

  const handleMonitorSync = async (jobId: string, toastId: string | number) => {
    const query = `
      query GetSyncStatus($jobId: ID!) {
        syncStatus(jobId: $jobId) {
          id
          status
          errorMessage
          logs {
            message
            createdAt
          }
        }
      }
    `;

    const poll = async () => {
      const result = await fetchGraphQL(query, { jobId });
      const status = result?.data?.syncStatus?.status;

      if (status === 'COMPLETED') {
        toast.success('Data sync completed successfully!', { id: toastId });
        loadInitialData(); // Refresh everything
        return true;
      } else if (status === 'FAILED') {
        const error = result?.data?.syncStatus?.errorMessage || 'Unknown sync error';
        toast.error(`Sync Failed: ${error}`, { id: toastId });
        return true;
      }
      return false;
    };

    // Initial check
    const done = await poll();
    if (done) return;

    // Poll every 5 seconds
    const interval = setInterval(async () => {
      const done = await poll();
      if (done) clearInterval(interval);
    }, 5000);
  };

  const handleSync = async (clientId: string, code: string) => {
    if (!clientId) { toast.error('Please select a client context'); return; }
    const loadingToast = toast.loading(`Syncing ${code}...`);
    setIsSyncing(`${clientId}-${code}`);
    try {
      const result = await fetchGraphQL(`
        mutation SyncClientConnector($clientId: ID!, $connectorCode: String!) {
          syncClientConnector(clientId: $clientId, connectorCode: $connectorCode) { id status }
        }
      `, { clientId, connectorCode: code });

      const jobId = result?.data?.syncClientConnector?.id;
      if (jobId) {
        await handleMonitorSync(jobId, loadingToast);
      } else {
        const errorMsg = result?.errors?.[0]?.message || 'Backend returned no Job ID';
        toast.error(`Failed to start sync: ${errorMsg}`, { id: loadingToast });
      }
    } catch (err) {
      toast.error('Sync error', { id: loadingToast });
    } finally {
      setIsSyncing(null);
    }
  };

  const handleFacebookLogin = (clientId?: string | null, tenantId?: string | null) => {
    if (!clientId) {
      toast.error('Please select a specific client from the sidebar before configuring Meta Ads.');
      return;
    }
    localStorage.setItem('fb_pending_client_id', clientId);
    if (tenantId) localStorage.setItem('fb_tenant_id', tenantId);
    const scope = 'ads_read,ads_management,business_management';

    const authUrl = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${FB_APP_ID}&redirect_uri=${FB_REDIRECT_URI}&scope=${scope}&response_type=code`;
    window.location.href = authUrl;
  };


  // Fetch client specific data
  useEffect(() => {
    if (!isAuthorized || !selectedClientId) return;

    const loadClientData = async () => {
      const perfResult = await fetchGraphQL(`
        query GetCampaignPerformance($clientId: String!) {
          campaignPerformance(clientId: $clientId) {
            name channel spend impressions clicks ctr
          }
        }
      `, { clientId: selectedClientId });

      if (perfResult?.data?.campaignPerformance) {
        const mappedCampaigns = perfResult.data.campaignPerformance.map((c: any, idx: number) => ({
          ...c,
          id: `fabric-${idx}`,
          clientId: selectedClientId,
          status: 'healthy', // Default for now
          active: true,
          roas: (Math.random() * 4 + 2).toFixed(1), // Mocking ROAS as it's not in the API yet
          budget: c.spend * 1.5,
          conv: Math.floor(c.clicks * 0.1)
        }));
        setCampaigns(mappedCampaigns);
      }
    };

    loadClientData();
  }, [isAuthorized, selectedClientId]);

  return (
    <>
      <Toaster position="top-right" richColors closeButton />
      {!isAuthorized ? (
        <LoginScreen
          onSuccess={(token: string, email: string, tId?: string, uId?: string) => {
            localStorage.setItem('auth_token', token);
            localStorage.setItem('user_email', email);
            if (tId) localStorage.setItem('tenant_id', tId);
            if (uId) localStorage.setItem('user_id', uId);
            setIsAuthorized(true);
            setCurrentUser(email);
            setTenantId(tId || null);
            setUserId(uId || null);
          }}
        />
      ) : (
        <div className="min-h-screen bg-[#F8F9FB] text-slate-900 font-['DM_Sans'] antialiased" onClick={() => showClientSwitcher && setShowClientSwitcher(false)}>
          {/* Desktop Sidebar */}
          <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-56 bg-white border-r border-slate-100 flex-col z-50 shadow-sm">
            <SidebarContent />
          </aside>

          {/* Mobile Sidebar */}
          <AnimatePresence>
            {showMobileMenu && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-50" onClick={() => setShowMobileMenu(false)}>
                <motion.aside
                  initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                  className="fixed left-0 top-0 h-screen w-56 bg-white border-r border-slate-100 flex flex-col shadow-xl"
                  onClick={e => e.stopPropagation()}
                >
                  <SidebarContent onClose={() => setShowMobileMenu(false)} />
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main */}
          <main className="lg:ml-56">
            {/* Header */}
            <header className="h-14 bg-white border-b border-slate-100 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-40 shadow-sm">
              <div className="flex items-center gap-3">
                <button onClick={() => setShowMobileMenu(true)} className="lg:hidden w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                </button>

                {/* Breadcrumb */}
                <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-500">
                  <span className="font-semibold text-slate-400">Venpep</span>
                  <ChevronRight className="w-3 h-3 text-slate-300" />
                  {activeClient && (
                    <>
                      <span className={`font-bold ${activeClient.textColor}`}>{activeClient.name}</span>
                      <ChevronRight className="w-3 h-3 text-slate-300" />
                    </>
                  )}
                  <span className="font-semibold text-slate-700 capitalize">{activeView === 'agency' ? 'Agency Overview' : activeView === 'ai' ? 'AI Analysis' : activeView.charAt(0).toUpperCase() + activeView.slice(1)}</span>
                </div>

                {/* Client badge on mobile */}
                {activeClient && (
                  <span className={`lg:hidden flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold ${activeClient.lightBg} ${activeClient.textColor} ${activeClient.lightBorder} border`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${activeClient.dotColor}`}></span>
                    {activeClient.name}
                  </span>
                )}

                <div className="relative hidden sm:block">
                  <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="search"
                    placeholder="Search campaigns, dashboards..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-52 lg:w-64 h-8 pl-8 pr-3 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/20 focus:bg-white transition-all placeholder-slate-400"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => { setActiveView('notifications'); setNotifications(0); }}
                    className="relative w-8 h-8 rounded-lg hover:bg-slate-50 flex items-center justify-center transition-colors"
                  >
                    <Bell className="w-4 h-4 text-slate-600" />
                    {notifications > 0 && <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full ring-1.5 ring-white"></span>}
                  </button>
                  <div className="w-px h-4 bg-slate-200 mx-0.5" />
                  <div className="flex items-center gap-2 px-2 py-1 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center text-white text-xs font-bold">PM</div>
                    <div className="hidden md:block">
                      <p className="text-xs font-bold text-slate-800 leading-tight">Product Manager</p>
                      <p className="text-[10px] text-slate-400">{currentUser || 'Owner · Venpep'}</p>
                    </div>
                    <button onClick={handleLogout} className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-lg transition-colors ml-2" title="Logout">
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </header>

            {/* Content */}
            <div className={`${activeView === 'ai' ? 'h-[calc(100vh-3.5rem)] flex flex-col p-4 sm:p-6' : 'p-4 sm:p-6 lg:p-8'}`}>
              <AnimatePresence mode="wait">
                {activeView === 'agency' && (
                  <AgencyOverviewScreen key="agency" clients={clients} campaigns={campaigns} dashboards={dashboards}
                    metricsSummary={metricsSummary} fabricConnected={fabricConnected}
                    onSelectClient={(id: string) => { setSelectedClientId(id); setActiveView('clients'); }}
                  />
                )}
                {activeView === 'clients' && (
                  <ClientsScreen key="clients" clients={clients} campaigns={campaigns} dashboards={dashboards}
                    selectedClientId={selectedClientId} setSelectedClientId={setSelectedClientId}
                    onViewDashboards={(clientId: string) => { setSelectedClientId(clientId); setActiveView('dashboards'); setSelectedDashboard(null); }}
                    onViewCampaigns={(clientId: string) => { setSelectedClientId(clientId); setActiveView('campaigns'); setViewMode('list'); }}
                    onAddClient={() => setShowClientModal(true)}
                  />
                )}
                {activeView === 'ai' && <AIScreen key="ai" campaigns={scopedCampaigns} activeClient={activeClient} />}
                {activeView === 'campaigns' && viewMode === 'list' && (
                  <CampaignsScreen key="campaigns"
                    campaigns={scopedCampaigns} allCampaigns={campaigns} setCampaigns={setCampaigns}
                    clients={clients} activeClient={activeClient} selectedClientId={selectedClientId}
                    setSelectedClientId={setSelectedClientId} campaignFilter={campaignFilter}
                    setCampaignFilter={setCampaignFilter} platformFilter={platformFilter}
                    setPlatformFilter={setPlatformFilter} showPlatformDropdown={showPlatformDropdown}
                    setShowPlatformDropdown={setShowPlatformDropdown} setShowCampaignModal={setShowCampaignModal}
                    setEditingCampaign={setEditingCampaign}
                    onViewDetails={(id: number) => { setSelectedCampaign(id); setViewMode('detail'); }}
                  />
                )}
                {activeView === 'campaigns' && viewMode === 'detail' && selectedCampaign && (
                  <CampaignDetailScreen key="campaign-detail"
                    campaign={campaigns.find(c => c.id === selectedCampaign)} clients={clients}
                    onBack={() => { setViewMode('list'); setSelectedCampaign(null); }}
                    onEdit={(c: any) => { setEditingCampaign(c); setShowCampaignModal(true); }}
                  />
                )}
                {activeView === 'analytics' && <AnalyticsScreen key="analytics" campaigns={scopedCampaigns} activeClient={activeClient} />}
                {activeView === 'audiences' && <AudiencesScreen key="audiences" activeClient={activeClient} />}
                {activeView === 'integrations' && (
                  <IntegrationsScreen key="integrations" clients={clients} fbAccessToken={fbAccessToken}
                    adAccountId={adAccountId} accountId={accountId} adAccountName={adAccountName}
                    fbCampaigns={fbCampaigns} onConnect={handleFacebookLogin}
                    onRefreshCampaigns={fetchMetaCampaigns}
                    onSync={handleSync}
                    isSyncing={isSyncing}
                  />
                )}
                {activeView === 'dashboards' && !selectedDashboard && (
                  <DashboardsScreen key="dashboards"
                    dashboards={scopedDashboards} allDashboards={dashboards} setDashboards={setDashboards}
                    clients={clients} activeClient={activeClient} selectedClientId={selectedClientId}
                    setSelectedClientId={setSelectedClientId} setShowDashboardModal={setShowDashboardModal}
                    onViewDashboard={setSelectedDashboard}
                  />
                )}
                {activeView === 'dashboards' && selectedDashboard && (
                  <DashboardViewerScreen key="dashboard-viewer"
                    dashboard={dashboards.find(d => d.id === selectedDashboard)}
                    campaigns={campaigns} clients={clients} onBack={() => setSelectedDashboard(null)}
                  />
                )}
                {activeView === 'data' && (
                  <DataSourcesScreen key="data"
                    clients={clients}
                    selectedClientId={selectedClientId}
                    tenantId={tenantId}
                    userId={userId}
                    onConnect={(clientId: string) => handleFacebookLogin(clientId, tenantId || userId)}
                    onSync={handleSync}
                    isSyncing={isSyncing}
                  />
                )}
                {activeView === 'reports' && <ReportsScreen key="reports" clients={clients} setShowReportModal={setShowReportModal} />}
                {activeView === 'team' && <TeamScreen key="team" setShowInviteModal={setShowInviteModal} />}
                {activeView === 'settings' && <SettingsScreen key="settings" />}
                {activeView === 'notifications' && <NotificationsScreen key="notifications" />}
              </AnimatePresence>
            </div>
          </main>

          {/* Modals */}
          <CampaignModal show={showCampaignModal} onClose={() => { setShowCampaignModal(false); setEditingCampaign(null); }}
            campaign={editingCampaign} clients={clients} activeClientId={selectedClientId}
            onSave={(c: any) => {
              if (editingCampaign) { setCampaigns(campaigns.map(x => x.id === c.id ? c : x)); toast.success('Campaign updated!'); }
              else { setCampaigns([...campaigns, { ...c, id: Date.now() }]); toast.success('Campaign created!'); }
              setShowCampaignModal(false); setEditingCampaign(null);
            }}
          />
          <DashboardModal show={showDashboardModal} onClose={() => setShowDashboardModal(false)} clients={clients} activeClientId={selectedClientId}
            onSave={(d: any) => { setDashboards([...dashboards, { ...d, id: Date.now() }]); setShowDashboardModal(false); toast.success('Dashboard created!'); }}
          />
          <ReportModal show={showReportModal} onClose={() => setShowReportModal(false)} />
          <InviteModal show={showInviteModal} onClose={() => setShowInviteModal(false)} />
          <ClientModal show={showClientModal} onClose={() => setShowClientModal(false)} onSave={handleCreateClient} />
        </div>
      )}
    </>
  );
}

// ─── Nav Link ──────────────────────────────────────────────────────────────────
function NavLink({ icon, label, active, badge, count, onClick }: any) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl transition-all text-sm font-medium group ${active ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
      <span className={`flex-shrink-0 transition-colors ${active ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'}`}>{icon}</span>
      <span className="flex-1 text-left text-xs">{label}</span>
      {badge && <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-100 text-emerald-700 rounded-md flex items-center gap-0.5"><span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></span>{badge}</span>}
      {count !== undefined && <span className={`text-[10px] font-bold rounded-md px-1.5 py-0.5 ${active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>{count}</span>}
    </button>
  );
}

function PageWrapper({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }} className={`space-y-6 ${className}`}>
      {children}
    </motion.div>
  );
}

// ─── Client Avatar ─────────────────────────────────────────────────────────────
function ClientAvatar({ client, size = 'md' }: { client: any; size?: 'sm' | 'md' | 'lg' }) {
  const sz = { sm: 'w-7 h-7 text-[10px]', md: 'w-9 h-9 text-xs', lg: 'w-12 h-12 text-sm' };
  return (
    <div className={`${sz[size]} rounded-xl bg-gradient-to-br ${client.color} flex items-center justify-center text-white font-bold flex-shrink-0 shadow-sm`}>
      {client.avatar}
    </div>
  );
}

function ClientBadge({ client }: { client: any }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border ${client.lightBg} ${client.lightBorder} ${client.textColor}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${client.dotColor}`}></span>
      {client.name}
    </span>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// AGENCY OVERVIEW SCREEN
// ═══════════════════════════════════════════════════════════════════════════════
function AgencyOverviewScreen({ clients, campaigns, dashboards, onSelectClient, metricsSummary, fabricConnected }: any) {
  const totalSpend = metricsSummary.reduce((s: number, m: any) => s + m.totalSpend, 0);
  const totalClicks = metricsSummary.reduce((s: number, m: any) => s + m.totalClicks, 0);
  const totalImpressions = metricsSummary.reduce((s: number, m: any) => s + m.totalImpressions, 0);
  const criticalCount = campaigns.filter((c: any) => c.status === 'critical').length;
  const avgRoas = campaigns.length ? (campaigns.reduce((s: number, c: any) => s + c.roas, 0) / campaigns.length) : 0;

  const clientStats = clients.map((client: any) => {
    const cc = campaigns.filter((c: any) => c.clientId === client.id);
    const cd = dashboards.filter((d: any) => d.clientId === client.id);
    return {
      ...client,
      spend: cc.reduce((s: number, c: any) => s + c.spend, 0),
      roas: cc.length ? (cc.reduce((s: number, c: any) => s + c.roas, 0) / cc.length) : 0,
      conv: cc.reduce((s: number, c: any) => s + c.conv, 0),
      activeCampaigns: cc.filter((c: any) => c.active).length,
      totalCampaigns: cc.length,
      dashboardCount: cd.length,
      criticals: cc.filter((c: any) => c.status === 'critical').length,
      warnings: cc.filter((c: any) => c.status === 'warning').length,
    };
  });

  return (
    <PageWrapper>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
              <Building2 className="w-3.5 h-3.5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Agency Overview</h1>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-sm text-slate-500">Venpep Agency · {clients.length} active clients</p>
            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-slate-100 rounded-full border border-slate-200">
              <div className={`w-1.5 h-1.5 rounded-full ${fabricConnected ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`}></div>
              <span className="text-[10px] font-bold text-slate-600">Fabric: {fabricConnected ? 'Connected' : 'Offline'}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="h-9 px-3 border border-slate-200 bg-white rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2 shadow-sm">
            <Download className="w-4 h-4 text-slate-400" /> Agency Report
          </button>
          <button className="h-9 px-4 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 flex items-center gap-2 shadow-sm">
            <Sparkles className="w-4 h-4" /> AI Summary
          </button>
        </div>
      </div>

      {/* Critical Alert */}
      {criticalCount > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-4 h-4 text-red-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-red-900">{criticalCount} campaigns across clients need immediate attention</p>
            <p className="text-xs text-red-700 mt-0.5">Orbit SaaS has 2 critical campaigns — creative fatigue and budget inefficiency detected.</p>
          </div>
          <button className="flex-shrink-0 h-8 px-3 bg-red-600 text-white rounded-lg text-xs font-bold hover:bg-red-700 transition-colors">View Issues</button>
        </div>
      )}

      {/* Agency KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { icon: <DollarSign className="w-5 h-5" />, label: 'Total Agency Spend', sub: 'All clients combined', value: `$${(totalSpend / 1000).toFixed(1)}k`, change: '+14.2%', pos: true, color: 'blue' },
          { icon: <TrendingUp className="w-5 h-5" />, label: 'Blended ROAS', sub: 'Across all accounts', value: `${avgRoas.toFixed(1)}×`, change: '+6.8%', pos: true, color: 'emerald' },
          { icon: <MousePointer className="w-5 h-5" />, label: 'Total Impressions', sub: 'All client campaigns', value: (totalImpressions / 1000000).toFixed(1) + 'M', change: '+19.1%', pos: true, color: 'violet' },
          { icon: <Zap className="w-5 h-5" />, label: 'Total Clicks', sub: 'All client campaigns', value: (totalClicks / 1000).toFixed(1) + 'k', change: '+12.5%', pos: true, color: 'amber' },
        ].map(m => (
          <MetricCard key={m.label} {...m} />
        ))}
      </div>

      {/* Client Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-slate-500" /> Client Accounts
          </h2>
          <span className="text-xs text-slate-400 bg-slate-100 px-2.5 py-1 rounded-lg">{clients.length} clients</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {clientStats.map((client: any) => (
            <div key={client.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer group" onClick={() => onSelectClient(client.id)}>
              {/* Top color bar */}
              <div className={`h-1.5 bg-gradient-to-r ${client.color}`}></div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <ClientAvatar client={client} size="md" />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">{client.name}</p>
                      <p className="text-[11px] text-slate-400 truncate">{client.industry}</p>
                    </div>
                  </div>
                  <StatusBadge status={client.status} small />
                </div>

                <div className="grid grid-cols-2 gap-2.5 mb-4">
                  {[
                    { k: 'Spend', v: `$${(client.spend / 1000).toFixed(1)}k` },
                    { k: 'Avg ROAS', v: `${client.roas.toFixed(1)}×`, color: client.roas >= 4 ? 'text-emerald-600' : client.roas >= 3 ? 'text-amber-600' : 'text-red-600' },
                    { k: 'Conversions', v: client.conv },
                    { k: 'Campaigns', v: `${client.activeCampaigns}/${client.totalCampaigns}` },
                  ].map(item => (
                    <div key={item.k} className="bg-slate-50 rounded-xl p-2.5">
                      <p className="text-[10px] text-slate-400 font-medium mb-0.5">{item.k}</p>
                      <p className={`text-sm font-bold font-['JetBrains_Mono'] ${(item as any).color || 'text-slate-900'}`}>{item.v}</p>
                    </div>
                  ))}
                </div>

                {/* Alert pills */}
                <div className="flex items-center gap-1.5 mb-4 flex-wrap">
                  {client.criticals > 0 && (
                    <span className="flex items-center gap-1 px-2 py-0.5 bg-red-50 border border-red-100 text-red-700 rounded-lg text-[10px] font-bold">
                      <AlertTriangle className="w-2.5 h-2.5" />{client.criticals} critical
                    </span>
                  )}
                  {client.warnings > 0 && (
                    <span className="flex items-center gap-1 px-2 py-0.5 bg-amber-50 border border-amber-100 text-amber-700 rounded-lg text-[10px] font-bold">
                      <AlertCircle className="w-2.5 h-2.5" />{client.warnings} at risk
                    </span>
                  )}
                  {client.criticals === 0 && client.warnings === 0 && (
                    <span className="flex items-center gap-1 px-2 py-0.5 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-lg text-[10px] font-bold">
                      <CheckCircle className="w-2.5 h-2.5" />All healthy
                    </span>
                  )}
                  <span className="flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-semibold ml-auto">
                    <LayoutDashboard className="w-2.5 h-2.5" />{client.dashboardCount} boards
                  </span>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <div className="text-[10px] text-slate-400">
                    <span className="font-semibold text-slate-600">{client.accountManager}</span> · AM
                  </div>
                  <div className="flex items-center gap-1.5">
                    {client.platforms.slice(0, 3).map((p: string) => (
                      <PlatformDot key={p} platform={p} size="sm" />
                    ))}
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Agency Spend Chart */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Spend by Client</h2>
            <p className="text-xs text-slate-400 mt-0.5">Monthly budget allocation across all accounts</p>
          </div>
          <span className="text-sm font-bold font-['JetBrains_Mono'] text-slate-700">${(totalSpend / 1000).toFixed(1)}k total</span>
        </div>
        <div className="space-y-3">
          {clientStats.map((client: any) => {
            const pct = totalSpend > 0 ? (client.spend / totalSpend) * 100 : 0;
            return (
              <div key={client.id} className="flex items-center gap-4">
                <div className="flex items-center gap-2 w-36 flex-shrink-0">
                  <span className={`w-2.5 h-2.5 rounded-full ${client.dotColor} flex-shrink-0`}></span>
                  <span className="text-xs font-semibold text-slate-700 truncate">{client.name}</span>
                </div>
                <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className={`h-full bg-gradient-to-r ${client.color} rounded-full`}
                  />
                </div>
                <div className="flex items-center gap-3 w-28 flex-shrink-0 text-right">
                  <span className="text-xs font-bold font-['JetBrains_Mono'] text-slate-900 ml-auto">${(client.spend / 1000).toFixed(1)}k</span>
                  <span className="text-[11px] text-slate-400 w-8">{pct.toFixed(0)}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Performance trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-1">Agency Spend Trend</h3>
          <p className="text-xs text-slate-400 mb-4">Combined spend across all clients, last 20 days</p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={performanceTrend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="agGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 11 }} formatter={(v: any) => [`$${(v / 1000).toFixed(1)}k`, 'Spend']} />
              <Area type="monotone" dataKey="spend" stroke="#7c3aed" strokeWidth={2.5} fill="url(#agGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-1">ROAS by Client</h3>
          <p className="text-xs text-slate-400 mb-4">Average return on ad spend per account</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={clientStats} layout="vertical" margin={{ top: 0, right: 20, left: 60, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}×`} domain={[0, 8]} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} axisLine={false} tickLine={false} width={55} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 11 }} formatter={(v: any) => [`${v.toFixed(1)}×`, 'ROAS']} />
              <Bar dataKey="roas" radius={[0, 6, 6, 0]} maxBarSize={20}>
                {clientStats.map((client: any, i: number) => {
                  const barColors: any = { nova: '#3b82f6', finedge: '#22c55e', bloombox: '#ec4899', orbit: '#7c3aed' };
                  return <Cell key={i} fill={barColors[client.id] || '#94a3b8'} />;
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </PageWrapper>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CLIENTS SCREEN
// ═══════════════════════════════════════════════════════════════════════════════
function ClientsScreen({ clients, campaigns, dashboards, selectedClientId, setSelectedClientId, onViewDashboards, onViewCampaigns, onAddClient }: any) {
  const activeClient = selectedClientId ? clients.find((c: any) => c.id === selectedClientId) : null;

  if (activeClient) {
    const cc = campaigns.filter((c: any) => c.clientId === activeClient.id);
    const cd = dashboards.filter((d: any) => d.clientId === activeClient.id);
    const spend = cc.reduce((s: number, c: any) => s + c.spend, 0);
    const roas = cc.length ? (cc.reduce((s: number, c: any) => s + c.roas, 0) / cc.length) : 0;
    const conv = cc.reduce((s: number, c: any) => s + c.conv, 0);

    return (
      <PageWrapper>
        <div className="flex items-center gap-3 mb-2">
          <button onClick={() => setSelectedClientId(null)} className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 font-semibold transition-colors">
            <ChevronRight className="w-3.5 h-3.5 rotate-180" /> All Clients
          </button>
          <span className="text-slate-300">/</span>
          <ClientBadge client={activeClient} />
        </div>

        {/* Client Header */}
        <div className={`bg-gradient-to-br ${activeClient.color} rounded-2xl p-6 text-white relative overflow-hidden`}>
          <div className="absolute right-0 top-0 w-48 h-48 bg-white/5 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute right-12 bottom-0 w-24 h-24 bg-white/5 rounded-full translate-y-8"></div>
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-white text-xl font-black border border-white/20">
                  {activeClient.avatar}
                </div>
                <div>
                  <h1 className="text-2xl font-black">{activeClient.name}</h1>
                  <p className="text-white/70 text-sm">{activeClient.industry}</p>
                  <p className="text-white/60 text-xs mt-0.5">Client since {activeClient.since}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white/70 text-xs font-semibold">Monthly Retainer</p>
                <p className="text-xl font-black">{activeClient.retainer}</p>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[
                { k: 'Ad Spend', v: `$${(spend / 1000).toFixed(1)}k` },
                { k: 'Avg ROAS', v: `${roas.toFixed(1)}×` },
                { k: 'Conversions', v: conv },
                { k: 'Campaigns', v: cc.length },
              ].map(m => (
                <div key={m.k} className="bg-white/15 backdrop-blur rounded-xl p-3 border border-white/20">
                  <p className="text-white/60 text-[10px] font-semibold">{m.k}</p>
                  <p className="text-white font-black text-lg font-['JetBrains_Mono']">{m.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-3">Account Details</h3>
            {[
              { k: 'Account Manager', v: activeClient.accountManager },
              { k: 'Industry', v: activeClient.industry },
              { k: 'Monthly Budget', v: `$${(activeClient.monthlyBudget / 1000).toFixed(0)}k` },
              { k: 'Retainer', v: activeClient.retainer },
              { k: 'Client Since', v: activeClient.since },
              { k: 'Status', v: activeClient.status.charAt(0).toUpperCase() + activeClient.status.slice(1) },
            ].map(row => (
              <div key={row.k} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                <span className="text-xs text-slate-500">{row.k}</span>
                <span className="text-xs font-bold text-slate-900">{row.v}</span>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-3">Campaigns</h3>
            <div className="space-y-2.5">
              {cc.map((campaign: any) => (
                <div key={campaign.id} className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                  <PlatformDot platform={campaign.channel} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-900 truncate">{campaign.name}</p>
                    <p className="text-[10px] text-slate-400">{campaign.channel}</p>
                  </div>
                  <StatusBadge status={campaign.status} small />
                </div>
              ))}
            </div>
            <button onClick={() => onViewCampaigns(activeClient.id)} className="w-full mt-3 h-8 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-colors flex items-center justify-center gap-1.5">
              View All Campaigns <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-3">Dashboards</h3>
            <div className="space-y-2.5">
              {cd.map((d: any) => (
                <div key={d.id} className={`p-2.5 rounded-xl border bg-gradient-to-r ${d.color} border-slate-200`}>
                  <p className="text-xs font-bold text-slate-900">{d.name}</p>
                  <div className="flex items-center gap-3 mt-1 text-[10px] text-slate-500">
                    <span className="flex items-center gap-1"><LayoutDashboard className="w-2.5 h-2.5" />{d.widgets} widgets</span>
                    {d.schedule && <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" />{d.schedule}</span>}
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => onViewDashboards(activeClient.id)} className="w-full mt-3 h-8 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-colors flex items-center justify-center gap-1.5">
              View Dashboards <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </PageWrapper>
    );
  }

  // All clients list
  return (
    <PageWrapper>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Client Accounts</h1>
          <p className="text-sm text-slate-500 mt-0.5">Venpep manages {clients.length} active client accounts</p>
        </div>
        <button onClick={onAddClient} className="h-9 px-4 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 flex items-center gap-2 shadow-sm">
          <Plus className="w-4 h-4" /> Add Client
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {clients.map((client: any) => {
          const cc = campaigns.filter((c: any) => c.clientId === client.id);
          const cd = dashboards.filter((d: any) => d.clientId === client.id);
          const spend = cc.reduce((s: number, c: any) => s + c.spend, 0);
          const roas = cc.length ? (cc.reduce((s: number, c: any) => s + c.roas, 0) / cc.length) : 0;
          return (
            <div key={client.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-all cursor-pointer group" onClick={() => setSelectedClientId(client.id)}>
              <div className={`h-1 bg-gradient-to-r ${client.color}`}></div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <ClientAvatar client={client} size="md" />
                    <div>
                      <p className="text-base font-bold text-slate-900">{client.name}</p>
                      <p className="text-xs text-slate-400">{client.industry}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <StatusBadge status={client.status} small />
                    <p className="text-[10px] text-slate-400 mt-1">Since {client.since}</p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2.5 mb-4">
                  {[
                    { k: 'Spend', v: `$${(spend / 1000).toFixed(1)}k` },
                    { k: 'ROAS', v: `${roas.toFixed(1)}×`, color: roas >= 4 ? 'text-emerald-600' : roas >= 3 ? 'text-amber-600' : 'text-red-600' },
                    { k: 'Campaigns', v: cc.length },
                    { k: 'Dashboards', v: cd.length },
                  ].map(m => (
                    <div key={m.k} className="bg-slate-50 rounded-xl p-2.5 text-center">
                      <p className="text-[9px] text-slate-400 font-semibold mb-0.5">{m.k}</p>
                      <p className={`text-sm font-bold font-['JetBrains_Mono'] ${(m as any).color || 'text-slate-900'}`}>{m.v}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-md bg-slate-200 flex items-center justify-center text-[9px] font-bold text-slate-600">
                      {client.accountManager.split(' ').map((n: string) => n[0]).join('')}
                    </div>
                    <span className="text-[11px] text-slate-500">{client.accountManager}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {client.platforms.map((p: string) => <PlatformDot key={p} platform={p} />)}
                    <span className="text-[10px] text-slate-400 ml-1">{client.retainer}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-600 ml-1 transition-colors" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </PageWrapper>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// DASHBOARDS SCREEN — Sectioned by Client
// ═══════════════════════════════════════════════════════════════════════════════
function DashboardsScreen({ dashboards, allDashboards, setDashboards, clients, activeClient, selectedClientId, setSelectedClientId, setShowDashboardModal, onViewDashboard }: any) {
  const toggleFavorite = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setDashboards(allDashboards.map((d: any) => d.id === id ? { ...d, favorite: !d.favorite } : d));
  };

  // Group dashboards by client
  const dashboardsByClient = clients.map((client: any) => ({
    client,
    items: dashboards.filter((d: any) => d.clientId === client.id),
  })).filter((g: any) => g.items.length > 0);

  const totalDashboards = dashboards.length;

  return (
    <PageWrapper>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboards</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {selectedClientId && activeClient ? (
              <span>Showing <ClientBadge client={activeClient} /> dashboards</span>
            ) : (
              `${totalDashboards} dashboards across ${dashboardsByClient.length} clients`
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {selectedClientId && (
            <button onClick={() => setSelectedClientId(null)} className="h-9 px-3 border border-slate-200 bg-white rounded-xl text-xs font-semibold hover:bg-slate-50 flex items-center gap-1.5 shadow-sm">
              <X className="w-3 h-3" /> Clear Filter
            </button>
          )}
          <button onClick={() => setShowDashboardModal(true)} className="h-9 px-4 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 flex items-center gap-2 shadow-sm">
            <Plus className="w-4 h-4" /> New Dashboard
          </button>
        </div>
      </div>

      {/* Client Filter Pills */}
      {!selectedClientId && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-slate-500 font-semibold">Filter by client:</span>
          {clients.map((client: any) => {
            const count = allDashboards.filter((d: any) => d.clientId === client.id).length;
            return (
              <button key={client.id} onClick={() => setSelectedClientId(client.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all hover:shadow-sm ${client.lightBg} ${client.lightBorder} ${client.textColor}`}>
                <span className={`w-2 h-2 rounded-full ${client.dotColor}`}></span>
                {client.name}
                <span className="opacity-60">({count})</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Favorites (only when showing all) */}
      {!selectedClientId && dashboards.some((d: any) => d.favorite) && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <p className="text-xs font-bold text-slate-700 uppercase tracking-widest">Starred</p>
            <span className="text-xs text-slate-400">({dashboards.filter((d: any) => d.favorite).length})</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {dashboards.filter((d: any) => d.favorite).map((d: any) => {
              const client = clients.find((c: any) => c.id === d.clientId);
              return <DashboardCard key={d.id} dashboard={d} client={client} onView={() => onViewDashboard(d.id)} onToggleFav={toggleFavorite} />;
            })}
          </div>
        </div>
      )}

      {/* Dashboards grouped by client */}
      {dashboardsByClient.map(({ client, items }: any) => (
        <div key={client.id}>
          {/* Client Section Header */}
          <div className={`flex items-center justify-between p-3.5 rounded-xl border mb-3 ${client.lightBg} ${client.lightBorder}`}>
            <div className="flex items-center gap-3">
              <ClientAvatar client={client} size="sm" />
              <div>
                <p className={`text-sm font-bold ${client.textColor}`}>{client.name}</p>
                <p className="text-[11px] text-slate-500">{client.industry} · {items.length} dashboard{items.length !== 1 ? 's' : ''}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                {client.platforms.map((p: string) => <PlatformDot key={p} platform={p} />)}
              </div>
              <button
                onClick={() => setSelectedClientId(selectedClientId === client.id ? null : client.id)}
                className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1"
              >
                {selectedClientId === client.id ? 'Show all' : 'Filter'} <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-2">
            {items.map((d: any) => (
              <DashboardCard key={d.id} dashboard={d} client={client} onView={() => onViewDashboard(d.id)} onToggleFav={toggleFavorite} />
            ))}
            {/* Add dashboard for this client */}
            <button onClick={() => { setSelectedClientId(client.id); setShowDashboardModal(true); }}
              className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-2xl p-6 hover:border-slate-300 hover:bg-slate-50 transition-all text-slate-400 hover:text-slate-600 min-h-[120px]">
              <Plus className="w-5 h-5" />
              <p className="text-xs font-semibold">Add Dashboard</p>
            </button>
          </div>
        </div>
      ))}
    </PageWrapper>
  );
}

function DashboardCard({ dashboard: d, client, onView, onToggleFav }: any) {
  return (
    <div onClick={onView} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-slate-300 hover:shadow-md transition-all cursor-pointer group">
      <div className={`h-24 bg-gradient-to-br ${d.color} flex items-end justify-between p-3 relative`}>
        <LayoutDashboard className="absolute top-3 left-3 w-8 h-8 text-slate-300/60" />
        {d.schedule && (
          <div className="flex items-center gap-1 px-2 py-1 bg-white/80 text-slate-700 rounded-lg text-[9px] font-bold">
            <Clock className="w-2 h-2" />{d.schedule}
          </div>
        )}
        <button onClick={e => onToggleFav(d.id, e)} className="ml-auto w-6 h-6 bg-white/80 rounded-md flex items-center justify-center hover:bg-white transition-colors">
          <Star className={`w-3 h-3 ${d.favorite ? 'text-amber-500 fill-amber-500' : 'text-slate-400'}`} />
        </button>
      </div>
      <div className="p-3.5">
        {client && (
          <div className="flex items-center gap-1.5 mb-2">
            <span className={`w-2 h-2 rounded-full ${client.dotColor}`}></span>
            <span className={`text-[10px] font-bold ${client.textColor}`}>{client.name}</span>
          </div>
        )}
        <p className="text-xs font-bold text-slate-900 mb-0.5 group-hover:text-slate-700 transition-colors">{d.name}</p>
        <p className="text-[11px] text-slate-400 mb-2.5">{d.description}</p>
        <div className="flex items-center justify-between text-[10px] text-slate-400">
          <span className="flex items-center gap-1"><LayoutDashboard className="w-2.5 h-2.5" />{d.widgets} widgets</span>
          {d.recipients > 0 && <span className="flex items-center gap-1"><Mail className="w-2.5 h-2.5" />{d.recipients}</span>}
          <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" />{d.updated}</span>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CAMPAIGNS SCREEN — Grouped by client when showing all
// ═══════════════════════════════════════════════════════════════════════════════
function CampaignsScreen({ campaigns, allCampaigns, setCampaigns, clients, activeClient, selectedClientId, setSelectedClientId, campaignFilter, setCampaignFilter, platformFilter, setPlatformFilter, showPlatformDropdown, setShowPlatformDropdown, setShowCampaignModal, setEditingCampaign, onViewDetails }: any) {
  const [pendingDelete, setPendingDelete] = useState<number | null>(null);

  const toggleCampaign = (id: number) => {
    const c = allCampaigns.find((x: any) => x.id === id);
    setCampaigns(allCampaigns.map((x: any) => x.id === id ? { ...x, active: !x.active } : x));
    toast.success(c?.active ? 'Campaign paused' : 'Campaign activated');
  };
  const deleteCampaign = (id: number) => {
    setCampaigns(allCampaigns.filter((x: any) => x.id !== id));
    setPendingDelete(null);
    toast.success('Campaign deleted');
  };

  const filterCounts = {
    all: campaigns.length,
    healthy: campaigns.filter((c: any) => c.status === 'healthy').length,
    warning: campaigns.filter((c: any) => c.status === 'warning').length,
    critical: campaigns.filter((c: any) => c.status === 'critical').length,
  };

  // Group by client when showing all
  const grouped = selectedClientId
    ? [{ client: activeClient, items: campaigns }]
    : clients.map((client: any) => ({
      client,
      items: campaigns.filter((c: any) => c.clientId === client.id),
    })).filter((g: any) => g.items.length > 0);

  return (
    <PageWrapper>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Campaigns</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {activeClient ? <span>Showing campaigns for <strong>{activeClient.name}</strong></span> : `${campaigns.filter((c: any) => c.active).length} active · ${campaigns.length} total across all clients`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Platform Filters (In Header) */}
          <div className="hidden lg:block relative">
            <button
              onClick={() => setShowPlatformDropdown(!showPlatformDropdown)}
              className="flex items-center gap-2.5 h-9 px-3.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-all shadow-sm group"
            >
              <div className="p-1 bg-slate-100 rounded-lg group-hover:bg-slate-200 transition-colors text-slate-500">
                {platformFilter === 'all' && <LayoutGrid className="w-3.5 h-3.5" />}
                {platformFilter === 'meta' && <Image className="w-3.5 h-3.5" />}
                {platformFilter === 'google' && <Search className="w-3.5 h-3.5" />}
                {platformFilter === 'linkedin' && <Briefcase className="w-3.5 h-3.5" />}
                {platformFilter === 'tiktok' && <Package className="w-3.5 h-3.5" />}
              </div>
              <span className="capitalize">{platformFilter === 'all' ? 'All Channels' : `${platformFilter} Ads`}</span>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${showPlatformDropdown ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {showPlatformDropdown && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowPlatformDropdown(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-[0_10px_40px_rgb(0,0,0,0.08)] z-50 overflow-hidden"
                  >
                    <div className="p-1.5">
                      {[
                        { key: 'all', label: 'All Channels', icon: <LayoutGrid className="w-3.5 h-3.5" /> },
                        { key: 'meta', label: 'Meta Ads', icon: <Image className="w-3.5 h-3.5" /> },
                        { key: 'google', label: 'Google Ads', icon: <Search className="w-3.5 h-3.5" /> },
                        { key: 'linkedin', label: 'LinkedIn Ads', icon: <Briefcase className="w-3.5 h-3.5" /> },
                        { key: 'tiktok', label: 'TikTok Ads', icon: <Package className="w-3.5 h-3.5" /> },
                      ].map(p => {
                        const isActive = platformFilter === p.key;
                        const count = p.key === 'all'
                          ? (selectedClientId ? allCampaigns.filter((c: any) => c.clientId === selectedClientId).length : allCampaigns.length)
                          : allCampaigns.filter((c: any) => (!selectedClientId || c.clientId === selectedClientId) && c.channel.toLowerCase() === p.key).length;

                        return (
                          <button
                            key={p.key}
                            onClick={() => { setPlatformFilter(p.key); setShowPlatformDropdown(false); }}
                            className={`w-full flex items-center justify-between px-3 h-10 rounded-xl text-[11px] font-semibold transition-all ${isActive
                              ? 'bg-slate-50 text-slate-900'
                              : 'text-slate-600 hover:bg-slate-50/80 hover:text-slate-900'
                              }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span className={isActive ? 'text-slate-900' : 'text-slate-400'}>{p.icon}</span>
                              {p.label}
                            </div>
                            <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-lg border border-slate-100">
                              {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {selectedClientId && (
            <button onClick={() => setSelectedClientId(null)} className="h-9 px-3 border border-slate-200 bg-white rounded-xl text-xs font-semibold hover:bg-slate-50 flex items-center gap-1.5 shadow-sm">
              <X className="w-3 h-3" /> All Clients
            </button>
          )}
        </div>
      </div>

      {/* Mobile Platform Filters */}
      <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 sm:-mx-0 sm:px-0 mt-2">
        {[
          { key: 'all', label: 'All', icon: <LayoutGrid className="w-3.5 h-3.5" /> },
          { key: 'meta', label: 'Meta', icon: <Image className="w-3.5 h-3.5" /> },
          { key: 'google', label: 'Google', icon: <Search className="w-3.5 h-3.5" /> },
          { key: 'linkedin', label: 'LinkedIn', icon: <Briefcase className="w-3.5 h-3.5" /> },
          { key: 'tiktok', label: 'TikTok', icon: <Package className="w-3.5 h-3.5" /> },
        ].map(p => {
          const isActive = platformFilter === p.key;
          const count = p.key === 'all'
            ? (selectedClientId ? allCampaigns.filter((c: any) => c.clientId === selectedClientId).length : allCampaigns.length)
            : allCampaigns.filter((c: any) => (!selectedClientId || c.clientId === selectedClientId) && c.channel.toLowerCase() === p.key).length;

          return (
            <button
              key={p.key}
              onClick={() => setPlatformFilter(p.key)}
              className={`flex items-center gap-2 h-8 px-4 text-[11px] font-bold rounded-full border whitespace-nowrap transition-all shadow-sm ${isActive
                ? 'bg-slate-900 text-white border-slate-900 ring-2 ring-slate-900/10'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
            >
              {p.icon}
              {p.label}
              <span className={`text-[10px] font-medium ${isActive ? 'text-slate-400' : 'text-slate-400'}`}>({count})</span>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap mb-4">
        {[
          { key: 'all', label: 'All' },
          { key: 'healthy', label: '✓ Healthy' },
          { key: 'warning', label: '⚠ At Risk' },
          { key: 'critical', label: '🔴 Critical' },
        ].map(f => (
          <button key={f.key} onClick={() => setCampaignFilter(f.key)}
            className={`h-8 px-3 text-xs font-semibold rounded-xl border transition-all shadow-sm ${campaignFilter === f.key ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}>
            {f.label}
            <span className={`ml-1.5 text-[10px] ${campaignFilter === f.key ? 'text-slate-300' : 'text-slate-400'}`}>({filterCounts[f.key as keyof typeof filterCounts]})</span>
          </button>
        ))}

        {/* Client filter pills */}
        {!selectedClientId && (
          <>
            <div className="w-px h-5 bg-slate-200 mx-1" />
            {clients.map((client: any) => {
              const count = allCampaigns.filter((c: any) => c.clientId === client.id).length;
              return (
                <button key={client.id} onClick={() => setSelectedClientId(client.id)}
                  className={`flex items-center gap-1.5 h-8 px-3 rounded-xl border text-[11px] font-semibold transition-all hover:shadow-sm ${client.lightBg} ${client.lightBorder} ${client.textColor}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${client.dotColor}`}></span>
                  {client.name} <span className="opacity-60">({count})</span>
                </button>
              );
            })}
          </>
        )}
      </div>

      {/* Campaign Groups */}
      {campaigns.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
          <Target className="w-12 h-12 mx-auto mb-3 text-slate-200" />
          <h3 className="text-base font-bold text-slate-700 mb-1">No campaigns found</h3>
          <p className="text-sm text-slate-400">Try adjusting your filters or create a new campaign.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {grouped.map(({ client, items }: any) => items.length === 0 ? null : (
            <div key={client?.id || 'all'}>
              {!selectedClientId && client && (
                <div className={`flex items-center justify-between p-3 rounded-xl border mb-3 ${client.lightBg} ${client.lightBorder}`}>
                  <div className="flex items-center gap-2.5">
                    <ClientAvatar client={client} size="sm" />
                    <div>
                      <p className={`text-sm font-bold ${client.textColor}`}>{client.name}</p>
                      <p className="text-[11px] text-slate-500">{items.length} campaign{items.length !== 1 ? 's' : ''} · {client.industry}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedClientId(client.id)} className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1">
                    Filter <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {items.map((campaign: any) => {
                  const campaignClient = clients.find((c: any) => c.id === campaign.clientId);
                  return (
                    <CampaignCard key={campaign.id} campaign={campaign} client={campaignClient}
                      showClientBadge={!selectedClientId}
                      onToggle={toggleCampaign}
                      onEdit={(c: any) => { setEditingCampaign(c); setShowCampaignModal(true); }}
                      onDelete={(id: number) => setPendingDelete(id)}
                      onViewDetails={() => onViewDetails(campaign.id)}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirm */}
      {pendingDelete && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl">
            <div className="w-11 h-11 rounded-xl bg-red-100 flex items-center justify-center mb-4"><Trash2 className="w-5 h-5 text-red-600" /></div>
            <h3 className="font-bold text-slate-900 mb-1">Delete Campaign?</h3>
            <p className="text-sm text-slate-500 mb-5">This will permanently remove the campaign. This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setPendingDelete(null)} className="flex-1 h-10 border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancel</button>
              <button onClick={() => deleteCampaign(pendingDelete)} className="flex-1 h-10 bg-red-600 text-white rounded-xl text-sm font-semibold hover:bg-red-700">Delete</button>
            </div>
          </motion.div>
        </div>
      )}
    </PageWrapper>
  );
}

function CampaignCard({ campaign: c, client, showClientBadge, onToggle, onEdit, onDelete, onViewDetails }: any) {
  const [showMenu, setShowMenu] = useState(false);
  const budgetPct = Math.min((c.spend / c.budget) * 100, 100);

  useEffect(() => {
    const handler = (e: MouseEvent) => { if (showMenu && !(e.target as HTMLElement).closest('.menu-container')) setShowMenu(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showMenu]);

  const platformInfo: any = {
    Meta: { color: 'bg-[#0866FF]', glow: 'shadow-blue-500/20', lightBg: 'bg-blue-50/50', icon: <div className="w-5 h-5 flex items-center justify-center"><svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg></div> },
    Google: { color: 'bg-[#4285F4]', glow: 'shadow-blue-600/20', lightBg: 'bg-emerald-50/50', icon: <Search className="w-4 h-4" /> },
    LinkedIn: { color: 'bg-[#0A66C2]', glow: 'shadow-indigo-500/20', lightBg: 'bg-indigo-50/50', icon: <Briefcase className="w-4 h-4" /> },
    TikTok: { color: 'bg-[#000000]', glow: 'shadow-black/20', lightBg: 'bg-slate-50/50', icon: <Package className="w-4 h-4" /> },
  };

  const p = platformInfo[c.channel] || { color: 'bg-slate-700', glow: 'shadow-slate-500/20', lightBg: 'bg-slate-50/50', icon: <Target className="w-4 h-4" /> };

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.005 }}
      onClick={onViewDetails}
      className={`relative group bg-white/70 backdrop-blur-xl border border-white shadow-[0_8px_40px_-12px_rgba(0,0,0,0.1)] rounded-[28px] p-6 transition-all cursor-pointer overflow-hidden ${!c.active ? 'opacity-75 grayscale-[0.3]' : ''}`}
    >
      {/* Premium Accent Line */}
      {client && <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${client.color} opacity-90`}></div>}

      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-4">
          <div className={`w-11 h-11 rounded-[14px] ${p.color} text-white flex items-center justify-center shadow-xl ${p.glow} ring-4 ring-white/50`}>
            {p.icon}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-[15px] font-bold text-slate-800 truncate leading-tight group-hover:text-black transition-colors">{c.name}</h3>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[8px] font-black uppercase tracking-widest ${p.lightBg} border-slate-100/50 text-slate-500`}>
                {c.channel}
              </span>
              <div className="flex items-center gap-1.5 bg-slate-100/50 px-2 py-0.5 rounded-full border border-slate-100/50">
                <span className={`w-1.5 h-1.5 rounded-full ${c.active ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`}></span>
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-tight">{c.active ? 'Active' : 'Paused'}</span>
              </div>
              {showClientBadge && client && (
                <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-200/60 transition-all hover:bg-white group/badge">
                  <p className="text-[9px] font-bold text-slate-600 truncate">{client.name}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="relative menu-container">
          <button
            onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
            className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-slate-100/80 text-slate-400 hover:text-slate-900 transition-all border border-transparent hover:border-slate-200"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          <AnimatePresence>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -10 }}
                className="absolute right-0 mt-2 w-40 bg-white/90 backdrop-blur-xl rounded-[18px] border border-slate-200 shadow-2xl z-50 p-1.5"
              >
                {[
                  { icon: <Edit3 className="w-4 h-4" />, label: 'Edit Campaign', action: () => onEdit(c) },
                  { icon: <Power className="w-4 h-4 text-amber-500" />, label: c.active ? 'Pause Ad' : 'Activate Ad', action: () => onToggle(c.id) },
                  { icon: <Trash2 className="w-4 h-4 text-red-500" />, label: 'Remove', action: () => onDelete(c.id), danger: true },
                ].map((item: any) => (
                  <button key={item.label} onClick={(e) => { e.stopPropagation(); setShowMenu(false); item.action(); }} className={`w-full text-left px-3 py-2.5 text-[11px] font-bold rounded-xl flex items-center gap-2.5 transition-colors ${item.danger ? 'text-red-600 hover:bg-red-50' : 'text-slate-700 hover:bg-slate-100'}`}>
                    {item.icon} {item.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-4 gap-2.5 mb-6">
        {[
          { label: 'ROAS', val: `${c.roas}×`, color: c.roas >= 4 ? 'text-emerald-600' : c.roas >= 3 ? 'text-amber-500' : 'text-red-500' },
          { label: 'Spend', val: `$${(c.spend / 1000).toFixed(1)}k` },
          { label: 'CTR', val: `${c.ctr}%` },
          { label: 'Conv.', val: c.conv },
        ].map(m => (
          <div key={m.label} className="bg-white rounded-2xl p-3 text-center border border-slate-100 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow group/metric">
            <p className="text-[9px] text-slate-400 font-black uppercase tracking-wider mb-1 opacity-80">{m.label}</p>
            <p className={`text-[12px] font-black font-['JetBrains_Mono'] ${m.color || 'text-slate-900'} tracking-tight`}>{m.val}</p>
          </div>
        ))}
      </div>

      {/* Progress & Timeline */}
      <div className="mb-6 space-y-2">
        <div className="flex justify-between items-end">
          <div className="space-y-0.5">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Utilization</p>
            <p className={`text-xs font-black ${budgetPct > 90 ? 'text-red-500' : budgetPct > 70 ? 'text-amber-500' : 'text-slate-800'}`}>{Math.round(budgetPct)}%</p>
          </div>
          <div className="text-right space-y-0.5 text-slate-400">
            <p className="text-[8px] font-black uppercase tracking-tighter leading-none italic opacity-60">Timeline</p>
            <p className="text-[9px] font-bold tracking-tighter leading-none">{c.start} — {c.end}</p>
          </div>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200/50 relative shadow-inner">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${budgetPct}%` }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className={`h-full rounded-full shadow-sm ${budgetPct > 90 ? 'bg-gradient-to-r from-red-500 to-rose-400' : budgetPct > 70 ? 'bg-gradient-to-r from-amber-500 to-orange-400' : 'bg-gradient-to-r from-emerald-500 to-teal-400'}`}
          />
        </div>
      </div>

      {/* Trend Footer */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black transition-all ${c.change > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
          {c.change > 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          {Math.abs(c.change)}% <span className="font-bold opacity-60">Performance</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-800 tracking-tight">${c.cpm}</p>
            <p className="text-[8px] font-bold text-slate-400 tracking-wider leading-none uppercase">CPM</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:bg-slate-900 group-hover:text-white transition-all cursor-pointer shadow-sm">
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Campaign Detail ────────────────────────────────────────────────────────────
function CampaignDetailScreen({ campaign: c, clients, onBack, onEdit }: any) {
  const [showOptimizations, setShowOptimizations] = useState(true);
  if (!c) return null;
  const client = clients?.find((cl: any) => cl.id === c.clientId);
  const budgetPct = (c.spend / c.budget) * 100;

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
      <button onClick={onBack} className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 mb-4 font-semibold transition-colors group">
        <ChevronRight className="w-3.5 h-3.5 rotate-180" /> Back to Campaigns
      </button>

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5 flex-wrap">
            {client && <ClientBadge client={client} />}
            <PlatformDot platform={c.channel} />
            <h1 className="text-xl font-bold text-slate-900">{c.name}</h1>
            <StatusBadge status={c.status} small />
          </div>
          <p className="text-sm text-slate-500">{c.channel} Ads · Updated 2 hours ago</p>
        </div>
        <div className="flex gap-2">
          {/* <button onClick={() => onEdit(c)} className="h-9 px-3 border border-slate-200 bg-white rounded-xl text-sm font-medium hover:bg-slate-50 flex items-center gap-2 shadow-sm"><Edit className="w-3.5 h-3.5 text-slate-400" />Edit</button> */}
          <button className="h-9 px-4 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 flex items-center gap-2 shadow-sm"><Download className="w-3.5 h-3.5" />Export</button>
        </div>
      </div>

      {/* Budget bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-4 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-bold text-slate-700">Budget Utilization</p>
          <p className="text-xs font-bold font-['JetBrains_Mono'] text-slate-900">${(c.spend / 1000).toFixed(1)}k / ${(c.budget / 1000).toFixed(0)}k</p>
        </div>
        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${budgetPct}%` }} transition={{ duration: 0.7 }} className={`h-full rounded-full ${budgetPct > 90 ? 'bg-red-500' : budgetPct > 70 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
        </div>
        <p className={`text-[10px] mt-1 font-semibold ${budgetPct > 90 ? 'text-red-600' : budgetPct > 70 ? 'text-amber-600' : 'text-emerald-600'}`}>{budgetPct.toFixed(0)}% of budget used</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-5">
        {[
          { label: 'Spend', value: `$${(c.spend / 1000).toFixed(1)}k`, sub: `Budget: $${(c.budget / 1000).toFixed(0)}k`, color: 'text-slate-900' },
          { label: 'ROAS', value: `${c.roas}×`, sub: 'Target: 4.0×', color: c.roas >= 4 ? 'text-emerald-600' : c.roas >= 3 ? 'text-amber-600' : 'text-red-600' },
          { label: 'Conversions', value: c.conv, sub: `$${(c.spend / c.conv).toFixed(0)} CPA`, color: 'text-slate-900' },
          { label: 'CTR', value: `${c.ctr}%`, sub: `Avg: ${(c.ctr - 0.2).toFixed(2)}%`, color: 'text-slate-900' },
          { label: 'Impressions', value: `${(c.impressions / 1000).toFixed(0)}k`, sub: `${c.clicks.toLocaleString()} clicks`, color: 'text-slate-900' },
          { label: 'Frequency', value: `${c.frequency || 0}×`, sub: c.frequency > 5 ? '⚠ Too high' : 'Healthy', color: c.frequency > 5 ? 'text-red-600' : 'text-slate-900' },
        ].map(kpi => (
          <div key={kpi.label} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <p className="text-[10px] text-slate-400 font-semibold mb-1.5">{kpi.label}</p>
            <p className={`text-lg font-bold font-['JetBrains_Mono'] ${kpi.color}`}>{kpi.value}</p>
            <p className="text-[10px] text-slate-400 mt-1">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* AI Reco */}
      {showOptimizations && c.status !== 'healthy' && (
        <div className={`border rounded-2xl p-5 mb-5 ${c.status === 'critical' ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'}`}>
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <Sparkles className={`w-4 h-4 ${c.status === 'critical' ? 'text-red-600' : 'text-amber-600'}`} />
              <h3 className={`text-sm font-bold ${c.status === 'critical' ? 'text-red-900' : 'text-amber-900'}`}>AI Recommendations</h3>
            </div>
            <button onClick={() => setShowOptimizations(false)} className="text-slate-400 hover:text-slate-600"><X className="w-3.5 h-3.5" /></button>
          </div>
          <div className="space-y-2 mb-4">
            {(c.status === 'critical' ? [
              { t: 'Creative fatigue detected', d: `Frequency at ${c.frequency}× (target ≤3×). Refresh ad creatives immediately.` },
              { t: 'Pause underperforming ad sets', d: 'Remove ad sets with CTR below 0.5% to cut wasteful spend.' },
            ] : [
              { t: 'Bid strategy adjustment needed', d: 'Switch from manual CPC to Target CPA to improve conversion efficiency.' },
            ]).map((rec, i) => (
              <div key={i} className={`flex gap-2.5 p-3 rounded-xl ${c.status === 'critical' ? 'bg-white/60 border border-red-100' : 'bg-white/60 border border-amber-100'}`}>
                <span className={`text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${c.status === 'critical' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>{i + 1}</span>
                <div>
                  <p className={`text-xs font-bold ${c.status === 'critical' ? 'text-red-900' : 'text-amber-900'}`}>{rec.t}</p>
                  <p className={`text-xs mt-0.5 ${c.status === 'critical' ? 'text-red-700' : 'text-amber-700'}`}>{rec.d}</p>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => toast.success('Optimization applied!')} className={`h-9 px-4 rounded-xl text-xs font-bold text-white ${c.status === 'critical' ? 'bg-red-600 hover:bg-red-700' : 'bg-amber-600 hover:bg-amber-700'} transition-colors`}>
            Apply Recommendations
          </button>
        </div>
      )}

      {/* Chart */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-5 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 mb-4">Performance Over Time</h3>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={performanceTrend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="cdGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0f172a" stopOpacity={0.1} /><stop offset="95%" stopColor="#0f172a" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 11 }} />
            <Area type="monotone" dataKey="spend" stroke="#0f172a" strokeWidth={2} fill="url(#cdGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-3">Top Ad Sets</h3>
          <div className="space-y-2.5">
            {['Lookalike 1–2%', 'Website Retargeting', 'Interest – Broad'].map((adset, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div>
                  <p className="text-xs font-semibold">{adset}</p>
                  <p className="text-[10px] text-slate-400">${(c.spend / 3 * (1 - i * 0.2)).toFixed(0)} spend</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-emerald-600 font-['JetBrains_Mono']">{(c.roas + (2 - i) * 0.5).toFixed(1)}× ROAS</p>
                  <p className="text-[10px] text-slate-400">{(c.conv / 3 * (1 - i * 0.2)).toFixed(0)} conv.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-3">Active Creatives</h3>
          <div className="grid grid-cols-2 gap-2.5">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="relative group cursor-pointer">
                <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl flex items-center justify-center border border-slate-200">
                  <Image className="w-6 h-6 text-slate-300" />
                </div>
                <div className="absolute inset-0 bg-black/60 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Eye className="w-4 h-4 text-white" />
                </div>
                <p className="text-[10px] text-slate-500 mt-1 text-center">{(c.ctr + (4 - i) * 0.3).toFixed(2)}% CTR</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Analytics Screen ─────────────────────────────────────────────────────────
function AnalyticsScreen({ campaigns, activeClient }: any) {
  const totalSpend = campaigns.reduce((s: number, c: any) => s + c.spend, 0);
  const totalConv = campaigns.reduce((s: number, c: any) => s + c.conv, 0);
  const avgRoas = campaigns.reduce((s: number, c: any) => s + c.roas, 0) / (campaigns.length || 1);

  return (
    <PageWrapper>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
          <p className="text-sm text-slate-500 mt-0.5">{activeClient ? <span>Performance insights for <strong>{activeClient.name}</strong></span> : 'Aggregate performance across all client accounts'}</p>
        </div>
        <button className="h-9 px-4 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 flex items-center gap-2 shadow-sm"><Download className="w-4 h-4" />Export</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { icon: <DollarSign className="w-4 h-4" />, label: 'Total Spend', value: `$${(totalSpend / 1000).toFixed(1)}k`, change: '+12.4%', pos: true, color: 'blue' },
          { icon: <TrendingUp className="w-4 h-4" />, label: 'Avg ROAS', value: `${avgRoas.toFixed(1)}×`, change: '+8.2%', pos: true, color: 'emerald' },
          { icon: <CheckCircle className="w-4 h-4" />, label: 'Conversions', value: totalConv, change: '+18.3%', pos: true, color: 'violet' },
          { icon: <Activity className="w-4 h-4" />, label: 'Active Campaigns', value: campaigns.filter((c: any) => c.active).length, color: 'amber' },
        ].map(m => <MetricCard key={m.label} {...m} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-1">Spend by Platform</h3>
          <p className="text-xs text-slate-400 mb-4">Budget allocation across channels</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={platformBarData} margin={{ top: 0, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="platform" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 11 }} formatter={(v: any) => [`$${(v / 1000).toFixed(1)}k`, 'Spend']} />
              <Bar dataKey="spend" radius={[6, 6, 0, 0]}>
                {platformBarData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-1">Conversion Share</h3>
          <p className="text-xs text-slate-400 mb-4">Distribution across platforms</p>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="55%" height={200}>
              <PieChart>
                <Pie data={conversionPieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {conversionPieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3 flex-1">
              {conversionPieData.map(item => {
                const total = conversionPieData.reduce((s, x) => s + x.value, 0);
                return (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }}></span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-700">{item.name}</p>
                      <p className="text-[10px] text-slate-400">{item.value} conv.</p>
                    </div>
                    <p className="text-xs font-bold">{((item.value / total) * 100).toFixed(0)}%</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 mb-1">Spend & ROAS Trend</h3>
        <p className="text-xs text-slate-400 mb-4">Daily performance over the last 20 days</p>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={performanceTrend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0f172a" stopOpacity={0.1} /><stop offset="95%" stopColor="#0f172a" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 11 }} />
            <Area type="monotone" dataKey="spend" stroke="#0f172a" strokeWidth={2} fill="url(#aGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </PageWrapper>
  );
}

// ─── Audiences Screen ──────────────────────────────────────────────────────────
function AudiencesScreen({ activeClient }: any) {
  const allAudiences = [
    { id: 1, clientId: 'nova', name: 'Lookalike — Top Purchasers 1–2%', size: 2400000, platform: 'Meta', type: 'Lookalike', campaigns: 3, growth: '+12%' },
    { id: 2, clientId: 'nova', name: 'Website Visitors – Last 30 Days', size: 156000, platform: 'Meta', type: 'Custom', campaigns: 2, growth: '+5%' },
    { id: 3, clientId: 'nova', name: 'In-Market: Sportswear', size: 3200000, platform: 'Google', type: 'In-Market', campaigns: 2, growth: '+3%' },
    { id: 4, clientId: 'finedge', name: 'CFO & Finance Directors', size: 480000, platform: 'LinkedIn', type: 'Job Title', campaigns: 2, growth: '+8%' },
    { id: 5, clientId: 'finedge', name: 'SMB Business Owners', size: 1100000, platform: 'Google', type: 'In-Market', campaigns: 1, growth: '-2%' },
    { id: 6, clientId: 'bloombox', name: 'Cart Abandoners – Last 14 Days', size: 38000, platform: 'Meta', type: 'Retargeting', campaigns: 1, growth: '+18%' },
    { id: 7, clientId: 'bloombox', name: 'Subscription UGC Viewers', size: 890000, platform: 'TikTok', type: 'Interest', campaigns: 1, growth: '+31%' },
    { id: 8, clientId: 'orbit', name: 'SaaS Decision Makers – APAC', size: 320000, platform: 'LinkedIn', type: 'Job Title', campaigns: 2, growth: '-8%' },
    { id: 9, clientId: 'orbit', name: 'Trial Signup Lookalike', size: 1600000, platform: 'Google', type: 'Lookalike', campaigns: 1, growth: '+2%' },
  ];

  const audiences = activeClient ? allAudiences.filter(a => a.clientId === activeClient.id) : allAudiences;
  const groupedByClient = CLIENTS.map(client => ({
    client,
    items: audiences.filter(a => a.clientId === client.id),
  })).filter(g => g.items.length > 0);

  const platformColors: any = { Meta: 'bg-blue-50 text-blue-700 border-blue-100', Google: 'bg-emerald-50 text-emerald-700 border-emerald-100', LinkedIn: 'bg-indigo-50 text-indigo-700 border-indigo-100', TikTok: 'bg-pink-50 text-pink-700 border-pink-100' };

  return (
    <PageWrapper>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Audiences</h1>
          <p className="text-sm text-slate-500 mt-0.5">{audiences.length} audience segments{activeClient ? ` for ${activeClient.name}` : ' across all clients'}</p>
        </div>
        <button className="h-9 px-4 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 flex items-center gap-2 shadow-sm"><Plus className="w-4 h-4" />Create Audience</button>
      </div>

      {groupedByClient.map(({ client, items }) => (
        <div key={client.id}>
          {!activeClient && (
            <div className={`flex items-center gap-3 p-3 rounded-xl border mb-3 ${client.lightBg} ${client.lightBorder}`}>
              <ClientAvatar client={client} size="sm" />
              <div>
                <p className={`text-sm font-bold ${client.textColor}`}>{client.name}</p>
                <p className="text-[11px] text-slate-500">{items.length} audience segments</p>
              </div>
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-6">
            {items.map(audience => (
              <div key={audience.id} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0 pr-3">
                    <p className="text-sm font-bold text-slate-900 mb-1">{audience.name}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`inline-flex items-center px-2 py-0.5 border rounded-lg text-[10px] font-bold ${platformColors[audience.platform]}`}>{audience.platform}</span>
                      <span className="text-[10px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-lg">{audience.type}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-base font-bold font-['JetBrains_Mono'] text-slate-900">
                      {audience.size >= 1000000 ? `${(audience.size / 1000000).toFixed(1)}M` : `${(audience.size / 1000).toFixed(0)}K`}
                    </p>
                    <p className={`text-[10px] font-bold ${audience.growth.startsWith('+') ? 'text-emerald-600' : 'text-red-600'}`}>{audience.growth}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span className="flex items-center gap-1"><Target className="w-2.5 h-2.5" />{audience.campaigns} active campaign{audience.campaigns !== 1 ? 's' : ''}</span>
                  <button className="font-semibold text-slate-600 hover:text-slate-900">View details →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </PageWrapper>
  );
}

// ─── AI Screen ─────────────────────────────────────────────────────────────────
function AIScreen({ campaigns, activeClient }: any) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: activeClient
        ? `Hello! I'm your AI analyst for **${activeClient.name}**. I've reviewed their ${campaigns.length} campaigns and have some insights ready.\n\nWhat would you like to explore?`
        : `Hello! I'm your AI marketing analyst for Venpep Agency. I've analyzed all ${campaigns.length} campaigns across your client accounts and have insights ready.\n\nWhat would you like to explore today?`
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    { label: 'Which client needs attention?', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
    { label: 'Top performing campaigns', icon: <TrendingUp className="w-3.5 h-3.5" /> },
    { label: 'Budget recommendations', icon: <DollarSign className="w-3.5 h-3.5" /> },
    { label: 'ROAS optimization tips', icon: <BarChart2 className="w-3.5 h-3.5" /> },
    { label: 'Weekly summary', icon: <FileText className="w-3.5 h-3.5" /> },
    { label: 'Audience insights', icon: <Users className="w-3.5 h-3.5" /> },
  ];

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isTyping]);

  const handleSend = (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;
    setMessages(prev => [...prev, { role: 'user', content: msg }]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Based on current campaign data${activeClient ? ` for ${activeClient.name}` : ' across all clients'}:\n\n• **Orbit SaaS** has 2 critical campaigns — immediate action needed on APAC retargeting\n• **Nova Sportswear** is the top performer with 5.5× blended ROAS\n• **BloomBox** TikTok campaign is showing exceptional +21% week-over-week growth\n• **FinEdge Capital** LinkedIn CPL is trending upward — bid strategy review recommended\n\nWould you like a detailed action plan for any client?`
      }]);
    }, 1800);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="h-full flex flex-col">
      <div className="mb-4 flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center"><Sparkles className="w-3.5 h-3.5 text-white" /></div>
            AI Analysis
            {activeClient && <ClientBadge client={activeClient} />}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 ml-9">Ask anything about your campaigns in natural language</p>
        </div>
        <span className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>Live
        </span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col flex-1 shadow-sm">
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs flex-shrink-0 shadow-sm ${msg.role === 'assistant' ? 'bg-gradient-to-br from-violet-500 to-indigo-600 text-white' : 'bg-slate-100 text-slate-700 font-bold'}`}>
                {msg.role === 'assistant' ? <Sparkles className="w-4 h-4" /> : 'PM'}
              </div>
              <div className={`flex-1 min-w-0 ${msg.role === 'user' ? 'flex justify-end' : ''}`}>
                <div className={`inline-block rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.role === 'assistant' ? 'bg-slate-50 border border-slate-100 rounded-tl-md text-slate-800 max-w-2xl' : 'bg-slate-900 text-white rounded-tr-md'}`}>
                  <p className="whitespace-pre-line break-words">
                    {msg.content.split('**').map((part, idx) => idx % 2 === 0 ? part : <strong key={idx}>{part}</strong>)}
                  </p>
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-md px-4 py-3">
                <div className="flex gap-1.5 items-center">
                  {[0, 150, 300].map(d => <div key={d} className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: `${d}ms` }}></div>)}
                  <span className="text-xs text-slate-400 ml-1">Analyzing...</span>
                </div>
              </div>
            </div>
          )}
          {messages.length === 1 && !isTyping && (
            <div className="pt-2">
              <p className="text-xs text-slate-400 mb-2.5 font-semibold">Quick prompts:</p>
              <div className="flex gap-2 flex-wrap">
                {quickActions.map((action, i) => (
                  <button key={i} onClick={() => handleSend(action.label)} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-slate-200 bg-white rounded-xl hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all shadow-sm">
                    {action.icon}{action.label}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div className="border-t border-slate-100 p-4 bg-slate-50/50 flex-shrink-0">
          <div className="flex gap-2">
            <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
              placeholder={activeClient ? `Ask about ${activeClient.name}'s campaigns...` : "Ask about any client's campaigns..."}
              className="flex-1 h-10 px-4 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/20 transition-all shadow-sm" />
            <button onClick={() => handleSend()} disabled={!input.trim()} className="h-10 px-4 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm flex items-center gap-2">
              <Send className="w-3.5 h-3.5" /><span className="hidden sm:inline">Send</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Helper to enrich API client data with UI properties
const enrichClient = (client: any) => ({
  ...client,
  avatar: client.name ? client.name.substring(0, 2).toUpperCase() : '??',
  color: 'from-slate-500 to-slate-700',
  dotColor: 'bg-slate-500',
  lightBg: 'bg-slate-50',
  lightBorder: 'border-slate-200',
  textColor: 'text-slate-700',
  platforms: [],
  accountManager: 'Unassigned',
  status: 'healthy',
  retainer: '-',
  since: 'Just now',
  icon: <ShoppingBag className="w-4 h-4" />
});

// ─── Integrations ──────────────────────────────────────────────────────────────
function IntegrationsScreen({ clients, fbAccessToken, adAccountId, accountId, adAccountName, fbCampaigns, onConnect, onRefreshCampaigns, onSync, isSyncing }: any) {


  const [selectedMetaClient, setSelectedMetaClient] = useState<string>(clients[0]?.id || '');
  const [showMetaClientDropdown, setShowMetaClientDropdown] = useState(false);



  const [syncing, setSyncing] = useState<number | null>(null);
  const integrations = [
    { id: 1, code: 'FACEBOOK_ADS', name: 'Meta Ads', desc: 'Facebook & Instagram', emoji: '📘', color: 'from-blue-50 to-blue-100/50', border: 'border-blue-200', badge: 'bg-blue-50 text-blue-700 border-blue-200', points: ['Campaigns', 'Ad Sets', 'Creatives', 'Insights'] },
    { id: 2, code: 'GOOGLE_ADS', name: 'Google Ads', desc: 'Search, Display & Shopping', emoji: '🔍', color: 'from-emerald-50 to-emerald-100/50', border: 'border-emerald-200', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', points: ['Search', 'Shopping', 'Keywords', 'Quality Score'] },
    { id: 3, code: 'LINKEDIN_ADS', name: 'LinkedIn Ads', desc: 'B2B professional advertising', emoji: '💼', color: 'from-indigo-50 to-indigo-100/50', border: 'border-indigo-200', badge: 'bg-indigo-50 text-indigo-700 border-indigo-200', points: ['Campaigns', 'Sponsored Content', 'Audience'] },
    { id: 4, code: 'TIKTOK_ADS', name: 'TikTok Ads', desc: 'Short-form video advertising', emoji: '🎵', color: 'from-pink-50 to-pink-100/50', border: 'border-pink-200', badge: 'bg-pink-50 text-pink-700 border-pink-200', points: ['Campaigns', 'Videos', 'Analytics'] },
  ];

  return (
    <PageWrapper>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Integrations</h1>
          <p className="text-sm text-slate-500 mt-0.5">{integrations.length} platforms connected · All syncing normally</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {integrations.map(ig => (
          <div key={ig.id} className={`bg-gradient-to-br ${ig.color} border ${ig.border} rounded-2xl p-5 hover:shadow-md transition-shadow`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-2xl w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-sm">{ig.emoji}</div>
                <div>
                  <h3 className="font-bold text-slate-900">{ig.name}</h3>
                  <p className="text-xs text-slate-500">{ig.desc}</p>
                </div>
              </div>
              <span className={`flex items-center gap-1.5 px-2.5 py-1 ${ig.badge} border rounded-xl text-xs font-bold`}>
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70 animate-pulse"></span>
                {ig.name === 'Meta Ads' && fbAccessToken ? 'Connected' : 'Live'}
              </span>
            </div>

            {/* Client tags */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              <span className="text-[10px] text-slate-500 font-semibold self-center">Used by:</span>
              {clients.filter((c: any) => c.platforms?.includes(ig.name.split(' ')[0])).map((client: any) => (
                <span key={client.id} className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold ${client.lightBg} ${client.textColor} ${client.lightBorder} border`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${client.dotColor}`}></span>{client.name}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2.5 mb-4 bg-white/60 rounded-xl p-3 border border-white">
              {[['Campaigns', 'Active'], ['Status', 'Live'], ['Last Sync', 'Synced']].map(([k, v]) => (
                <div key={k as string}><p className="text-[9px] text-slate-500 mb-0.5">{k}</p><p className="text-xs font-bold text-slate-900">{v}</p></div>
              ))}
            </div>

            <div className="mb-4">
              <div className="flex flex-wrap gap-1.5">
                {ig.points.map((p, i) => (
                  <span key={i} className="flex items-center gap-1 px-2 py-0.5 bg-white/80 border border-white text-slate-700 rounded-lg text-[10px] font-semibold"><Check className="w-2.5 h-2.5 text-emerald-500" />{p}</span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {ig.name === 'Meta Ads' && !fbAccessToken ? (
                <div className="space-y-2">
                  <div className="relative">
                    <p className="text-[10px] text-slate-500 font-bold mb-1 uppercase tracking-tight">Select Client Context</p>
                    <button
                      onClick={() => setShowMetaClientDropdown(!showMetaClientDropdown)}
                      className="w-full h-9 flex items-center justify-between px-3 bg-white border border-slate-200 rounded-xl text-xs font-semibold hover:border-slate-300 transition-all"
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded bg-gradient-to-br ${clients.find((c: any) => c.id === selectedMetaClient)?.color || 'from-slate-400 to-slate-500'} flex items-center justify-center text-[8px] text-white font-bold`}>
                          {clients.find((c: any) => c.id === selectedMetaClient)?.avatar[0]}
                        </div>
                        {clients.find((c: any) => c.id === selectedMetaClient)?.name || 'Select Client'}
                      </div>
                      <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${showMetaClientDropdown ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {showMetaClientDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
                          className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden"
                        >
                          {clients.map((client: any) => (
                            <button
                              key={client.id}
                              onClick={() => { setSelectedMetaClient(client.id); setShowMetaClientDropdown(false); }}
                              className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-medium hover:bg-slate-50 transition-colors ${selectedMetaClient === client.id ? 'bg-slate-900 text-white' : 'text-slate-600'}`}
                            >
                              <div className={`w-4 h-4 rounded bg-gradient-to-br ${client.color} flex items-center justify-center text-[8px] text-white font-bold`}>
                                {client.avatar[0]}
                              </div>
                              {client.name}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <button onClick={() => onConnect(selectedMetaClient)} className="w-full h-10 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 flex items-center justify-center gap-2 shadow-lg shadow-blue-200 transition-all active:scale-[0.98]">
                    <Link2 className="w-4 h-4" />Connect Meta Ads
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button onClick={() => onSync(selectedMetaClient, 'FACEBOOK_ADS')} disabled={isSyncing === `${selectedMetaClient}-FACEBOOK_ADS`}
                    className="flex-1 h-8 bg-white border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 flex items-center justify-center gap-1.5 disabled:opacity-50 shadow-sm">
                    <RefreshCw className={`w-3 h-3 ${isSyncing === `${selectedMetaClient}-FACEBOOK_ADS` ? 'animate-spin' : ''}`} />
                    {isSyncing === `${selectedMetaClient}-FACEBOOK_ADS` ? 'Syncing...' : 'Sync Now'}
                  </button>
                  <button className="flex-1 h-8 bg-white border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 flex items-center justify-center gap-1.5 shadow-sm">
                    <Settings className="w-3 h-3" />Settings
                  </button>
                </div>
              )}
            </div>

            {ig.name === 'Meta Ads' && (fbAccessToken || adAccountId || accountId) && (
              <div className="mt-3 pt-3 border-t border-white/40 space-y-2">
                {adAccountName && (
                  <p className="text-xs font-bold text-blue-900 mb-1">{adAccountName}</p>
                )}
                {adAccountId && (
                  <p className="text-[10px] text-slate-500 font-semibold">
                    Ad Account: <span className="text-blue-700 font-mono">{adAccountId}</span>
                  </p>
                )}
                {accountId && (
                  <p className="text-[10px] text-slate-500 font-semibold">
                    Account ID: <span className="text-slate-600 font-mono">{accountId}</span>
                  </p>
                )}

                {/* JSON Payload for Mock/No-Backend Testing */}
                <div className="mt-2 p-2 bg-slate-900 rounded-lg overflow-hidden">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Connection JSON Payload</p>
                    <button
                      onClick={() => {
                        const json = localStorage.getItem('fb_last_connection_json');
                        if (json) { navigator.clipboard.writeText(json); toast.success('JSON Copied!'); }
                      }}
                      className="text-[9px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded hover:bg-slate-700 transition-colors"
                    >
                      Copy JSON
                    </button>
                  </div>
                  <pre className="text-[8px] text-emerald-400 font-mono overflow-x-auto whitespace-pre pb-1 max-h-32 scrollbar-thin scrollbar-thumb-slate-700">
                    {localStorage.getItem('fb_last_connection_json') || '// Connect to generate payload'}
                  </pre>
                </div>

                {fbAccessToken && (
                  <div className="group/token relative pt-1">
                    <p className="text-[10px] text-slate-500 font-semibold truncate pr-6">
                      Access Token: <span className="text-slate-600 font-mono text-[9px]">{fbAccessToken}</span>
                    </p>
                    <button
                      onClick={() => { navigator.clipboard.writeText(fbAccessToken); toast.success('Token copied!'); }}
                      className="absolute right-0 top-1 opacity-0 group-hover/token:opacity-100 transition-opacity p-0.5 hover:bg-white rounded"
                    >
                      <Share2 className="w-2.5 h-2.5 text-slate-400" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {ig.name === 'Meta Ads' && fbCampaigns.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-[10px] font-bold text-slate-900 uppercase tracking-wider">Live Campaigns ({fbCampaigns.length})</h4>
                  <button onClick={onRefreshCampaigns} className="p-1 hover:bg-slate-50 rounded-lg transition-colors text-blue-600">
                    <RefreshCw className="w-3 h-3" />
                  </button>
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-200">
                  {fbCampaigns.map((camp: any) => (
                    <div key={camp.id} className="p-2 bg-slate-50/80 rounded-lg border border-slate-100 flex items-center justify-between group hover:border-blue-100 transition-colors">
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-slate-800 truncate">{camp.name}</p>
                        <p className="text-[9px] text-slate-400 font-mono">{camp.id}</p>
                      </div>
                      <div className={`px-1.5 py-0.5 rounded-full text-[8px] font-bold uppercase ${camp.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                        {camp.status}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 p-2 bg-blue-50 rounded-lg border border-blue-100/50">
                  <p className="text-[9px] text-blue-700 font-medium leading-relaxed">
                    <strong>Pro Tip:</strong> These campaigns are now integrated into your main <strong>Campaigns</strong> view and AI insights.
                  </p>
                </div>
              </div>
            )}

          </div>
        ))}
      </div>
    </PageWrapper>
  );
}

// ─── Dashboard Viewer ───────────────────────────────────────────────────���──────
function DashboardViewerScreen({ dashboard, campaigns, clients, onBack }: any) {
  if (!dashboard) return null;
  const client = clients?.find((c: any) => c.id === dashboard.clientId);
  const clientCampaigns = campaigns.filter((c: any) => c.clientId === dashboard.clientId);
  const totalSpend = clientCampaigns.reduce((s: number, c: any) => s + c.spend, 0);
  const totalConv = clientCampaigns.reduce((s: number, c: any) => s + c.conv, 0);
  const avgRoas = clientCampaigns.length ? (clientCampaigns.reduce((s: number, c: any) => s + c.roas, 0) / clientCampaigns.length) : 0;

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
      <button onClick={onBack} className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 mb-4 font-semibold transition-colors group">
        <ChevronRight className="w-3.5 h-3.5 rotate-180" /> Back to Dashboards
      </button>

      <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
        <div>
          {client && <div className="mb-2"><ClientBadge client={client} /></div>}
          <h1 className="text-2xl font-bold text-slate-900">{dashboard.name}</h1>
          <p className="text-sm text-slate-500 mt-0.5">{dashboard.description} · Updated {dashboard.updated}</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="h-9 px-3 border border-slate-200 bg-white rounded-xl text-sm font-medium hover:bg-slate-50 flex items-center gap-2 shadow-sm"><Share2 className="w-3.5 h-3.5 text-slate-400" />Share</button>
          <button className="h-9 px-4 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 flex items-center gap-2 shadow-sm"><Download className="w-3.5 h-3.5" />Export</button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          { label: 'Total Spend', value: `$${(totalSpend / 1000).toFixed(1)}k`, change: '+12.4%', pos: true },
          { label: 'Avg ROAS', value: `${avgRoas.toFixed(1)}×`, change: '+8.2%', pos: true },
          { label: 'Conversions', value: totalConv, change: '+18.3%', pos: true },
          { label: 'Active Campaigns', value: clientCampaigns.filter((c: any) => c.active).length, change: `of ${clientCampaigns.length} total`, pos: true },
        ].map(m => (
          <div key={m.label} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <p className="text-xs text-slate-400 font-medium mb-1.5">{m.label}</p>
            <p className="text-2xl font-bold font-['JetBrains_Mono'] text-slate-900 mb-1">{m.value}</p>
            <p className={`text-xs font-semibold ${m.pos ? 'text-emerald-600' : 'text-red-600'}`}>{m.change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold mb-4">Spend Trend</h3>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={performanceTrend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="dvGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.15} /><stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 11 }} />
              <Area type="monotone" dataKey="spend" stroke="#7c3aed" strokeWidth={2} fill="url(#dvGrad2)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold mb-4">Campaign Performance</h3>
          <div className="space-y-3">
            {clientCampaigns.sort((a: any, b: any) => b.roas - a.roas).map((c: any) => (
              <div key={c.id} className="flex items-center gap-3">
                <PlatformDot platform={c.channel} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-900 truncate">{c.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(c.roas / 8) * 100}%` }} />
                    </div>
                  </div>
                </div>
                <span className={`text-xs font-bold font-['JetBrains_Mono'] flex-shrink-0 ${c.roas >= 4 ? 'text-emerald-600' : c.roas >= 3 ? 'text-amber-600' : 'text-red-600'}`}>{c.roas}×</span>
                <StatusBadge status={c.status} small />
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Data Sources ──────────────────────────────────────────────────────────────
function DataSourcesScreen({ onConnect, onSync, isSyncing, clients, selectedClientId }: any) {
  const activeClient = clients.find((c: any) => c.id === selectedClientId);

  const sources = [
    { id: 1, code: 'FACEBOOK_ADS', name: 'Meta Business Suite', type: 'Ad Platform', status: 'synced', lastSync: '2 min ago', records: '1.2M', icon: <Globe className="w-5 h-5 text-blue-600" /> },
    { id: 2, code: 'GOOGLE_ADS', name: 'Google Analytics 4', type: 'Web Analytics', status: 'synced', lastSync: '5 min ago', records: '850k', icon: <Activity className="w-5 h-5 text-orange-500" /> },
    { id: 3, code: 'SHOPIFY', name: 'Shopify Store', type: 'eCommerce', status: 'synced', lastSync: '15 min ago', records: '320k', icon: <ShoppingBag className="w-5 h-5 text-emerald-600" /> },
    { id: 4, code: 'HUBSPOT', name: 'HubSpot CRM', type: 'CRM', status: 'warning', lastSync: '2 hr ago', records: '45k', icon: <Users className="w-5 h-5 text-orange-600" /> },
    { id: 5, code: 'LINKEDIN_ADS', name: 'LinkedIn Campaign Manager', type: 'Ad Platform', status: 'synced', lastSync: '10 min ago', records: '280k', icon: <Briefcase className="w-5 h-5 text-blue-700" /> },
    { id: 6, code: 'STRIPE', name: 'Stripe Payments', type: 'Payments', status: 'error', lastSync: 'Failed', records: '—', icon: <Landmark className="w-5 h-5 text-indigo-600" /> },
  ];

  const sc: any = {
    synced: { label: 'Synced', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-100', dot: 'bg-emerald-500' },
    warning: { label: 'Stale', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-100', dot: 'bg-amber-500' },
    error: { label: 'Error', bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-100', dot: 'bg-red-500' },
  };

  return (
    <PageWrapper>
      {/* Header with Breadcrumbs & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span className="hover:text-slate-600 cursor-pointer transition-colors">Venpep</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-900 font-bold">{activeClient?.name || 'Sreevatsa'}</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-900 font-bold">Data</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mt-2">Data Sources</h1>
          <p className="text-sm text-slate-500">Manage connected sources and sync schedules</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-slate-600 transition-colors" />
            <input
              type="text"
              placeholder="Search campaigns, dashboards..."
              className="h-10 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/5 focus:bg-white transition-all w-64 shadow-sm"
            />
          </div>
          <button className="h-10 px-5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 flex items-center gap-2 shadow-lg shadow-slate-900/10 transition-all active:scale-[0.98]">
            <Plus className="w-4 h-4" />Add Source
          </button>
        </div>
      </div>

      {/* Grid of Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sources.map(s => {
          const c = sc[s.status];
          const isActuallySyncing = isSyncing === `${selectedClientId}-${s.code}`;

          return (
            <div key={s.id} className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-300 group">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-300">
                    {s.icon}
                  </div>
                  <div>
                    <p className="text-base font-bold text-slate-900">{s.name}</p>
                    <p className="text-xs text-slate-400 font-medium">{s.type} · {s.records} records</p>
                  </div>
                </div>
                <span className={`flex items-center gap-1.5 px-3 py-1.5 ${c.bg} ${c.text} rounded-full text-[10px] font-bold uppercase tracking-wider`}>
                  <span className={`w-1.5 h-1.5 ${c.dot} rounded-full ${s.status === 'synced' ? 'animate-pulse' : ''}`}></span>
                  {c.label}
                </span>
              </div>

              {s.status === 'error' && (
                <div className="flex items-center gap-3 p-3.5 bg-red-50 border border-red-100 rounded-2xl mb-5 text-[11px] font-bold text-red-700 animate-in fade-in slide-in-from-top-1">
                  <div className="w-6 h-6 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-3.5 h-3.5" />
                  </div>
                  Check credentials or API limits
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => onSync(selectedClientId, s.code)}
                  disabled={isActuallySyncing}
                  className="flex-1 h-11 border border-slate-100 rounded-2xl text-xs font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-200 flex items-center justify-center gap-2 transition-all disabled:opacity-50 shadow-sm"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isActuallySyncing ? 'animate-spin' : ''}`} />
                  {isActuallySyncing ? 'Refreshing...' : 'Refresh'}
                </button>
                <button
                  onClick={() => s.code === 'FACEBOOK_ADS' ? onConnect(selectedClientId) : toast.info(`${s.name} configuration coming soon!`)}
                  className="flex-1 h-11 border border-slate-100 rounded-2xl text-xs font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-200 flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <Settings className="w-3.5 h-3.5" />Configure
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </PageWrapper>
  );
}

// ─── Reports Screen ─────────────────────────────────────────────────────────────
function ReportsScreen({ clients, setShowReportModal }: any) {
  const reports = [
    { id: 1, clientId: 'nova', name: 'Nova — Weekly Performance', frequency: 'Weekly', lastSent: '3 days ago', recipients: 3, status: 'active' },
    { id: 2, clientId: 'finedge', name: 'FinEdge — Lead Gen Report', frequency: 'Monthly', lastSent: '12 days ago', recipients: 4, status: 'active' },
    { id: 3, clientId: 'bloombox', name: 'BloomBox — DTC Summary', frequency: 'Weekly', lastSent: '1 day ago', recipients: 2, status: 'active' },
    { id: 4, clientId: 'orbit', name: 'Orbit — Pipeline Digest', frequency: 'Daily', lastSent: 'Today 9am', recipients: 5, status: 'paused' },
    { id: 5, clientId: 'nova', name: 'Nova — Q2 Campaign Analysis', frequency: 'One-time', lastSent: 'Apr 5', recipients: 5, status: 'sent' },
  ];

  const groupedReports = clients.map((client: any) => ({
    client,
    items: reports.filter(r => r.clientId === client.id),
  })).filter((g: any) => g.items.length > 0);

  return (
    <PageWrapper>
      <div className="flex items-start justify-between gap-4">
        <div><h1 className="text-2xl font-bold">Reports</h1><p className="text-sm text-slate-500 mt-0.5">{reports.filter(r => r.status === 'active').length} active scheduled reports across all clients</p></div>
        <button onClick={() => setShowReportModal(true)} className="h-9 px-4 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 flex items-center gap-2 shadow-sm"><Plus className="w-4 h-4" />Create Report</button>
      </div>

      {groupedReports.map(({ client, items }: any) => (
        <div key={client.id}>
          <div className={`flex items-center gap-3 p-3 rounded-xl border mb-3 ${client.lightBg} ${client.lightBorder}`}>
            <ClientAvatar client={client} size="sm" />
            <div>
              <p className={`text-sm font-bold ${client.textColor}`}>{client.name}</p>
              <p className="text-[11px] text-slate-500">{items.length} report{items.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm mb-6">
            {items.map((r: any, idx: number) => (
              <div key={r.id} className={`p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors ${idx < items.length - 1 ? 'border-b border-slate-50' : ''}`}>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${r.status === 'active' ? 'bg-blue-50' : 'bg-slate-100'}`}>
                  <FileText className={`w-4 h-4 ${r.status === 'active' ? 'text-blue-600' : 'text-slate-400'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900">{r.name}</p>
                  <div className="flex items-center gap-3 mt-0.5 text-[10px] text-slate-400">
                    <span className="flex items-center gap-1"><RefreshCw className="w-2.5 h-2.5" />{r.frequency}</span>
                    <span className="flex items-center gap-1"><Users className="w-2.5 h-2.5" />{r.recipients} recipients</span>
                    <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" />{r.lastSent}</span>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${r.status === 'active' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : r.status === 'paused' ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                  {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                </span>
                <div className="flex items-center gap-1">
                  <button className="w-7 h-7 border border-slate-200 rounded-lg hover:bg-slate-50 flex items-center justify-center"><Download className="w-3 h-3 text-slate-500" /></button>
                  <button className="w-7 h-7 border border-slate-200 rounded-lg hover:bg-slate-50 flex items-center justify-center"><Edit className="w-3 h-3 text-slate-500" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </PageWrapper>
  );
}

// ─── Team Screen ──────────────────────────────────────────────────────────────
function TeamScreen({ setShowInviteModal }: any) {
  const members = [
    { id: 1, name: 'Product Manager', email: 'pm@venpep.com', role: 'Owner', avatar: 'PM', status: 'online', clients: ['All Clients'], joined: 'Jan 2023' },
    { id: 2, name: 'Rohan Patel', email: 'rohan@venpep.com', role: 'Account Manager', avatar: 'RP', status: 'online', clients: ['Nova Sportswear', 'BloomBox'], joined: 'Feb 2023' },
    { id: 3, name: 'Anitha Singh', email: 'anitha@venpep.com', role: 'Account Manager', avatar: 'AS', status: 'away', clients: ['FinEdge Capital'], joined: 'Jun 2023' },
    { id: 4, name: 'Dev Team Lead', email: 'dev@venpep.com', role: 'Analyst', avatar: 'DT', status: 'offline', clients: ['Orbit SaaS'], joined: 'Sep 2022' },
  ];
  const statusCfg: any = { online: 'bg-emerald-500', away: 'bg-amber-500', offline: 'bg-slate-300' };

  return (
    <PageWrapper>
      <div className="flex items-start justify-between gap-4">
        <div><h1 className="text-2xl font-bold">Team</h1><p className="text-sm text-slate-500 mt-0.5">{members.length} team members managing {clients.length} clients</p></div>
        <button onClick={() => setShowInviteModal(true)} className="h-9 px-4 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 flex items-center gap-2 shadow-sm"><UserPlus className="w-4 h-4" />Invite</button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/60">
          <div className="grid grid-cols-12 gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <div className="col-span-4">Member</div>
            <div className="col-span-3 hidden sm:block">Role</div>
            <div className="col-span-4 hidden md:block">Assigned Clients</div>
            <div className="col-span-1"></div>
          </div>
        </div>
        {members.map(m => (
          <div key={m.id} className="p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors">
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-4 flex items-center gap-3">
                <div className="relative flex-shrink-0">
                  <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-white text-xs font-bold">{m.avatar}</div>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${statusCfg[m.status]}`}></div>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{m.name}</p>
                  <p className="text-[10px] text-slate-400 truncate">{m.email}</p>
                </div>
              </div>
              <div className="col-span-3 hidden sm:block">
                <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">{m.role}</span>
              </div>
              <div className="col-span-4 hidden md:flex items-center gap-1.5 flex-wrap">
                {m.clients.map(clientName => {
                  if (clientName === 'All Clients') return <span key={clientName} className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-lg">All Clients</span>;
                  const client = CLIENTS.find(c => c.name === clientName);
                  return client ? (
                    <span key={clientName} className={`text-[10px] font-bold px-2 py-0.5 rounded-lg ${client.lightBg} ${client.textColor} ${client.lightBorder} border`}>
                      {clientName}
                    </span>
                  ) : null;
                })}
              </div>
              <div className="col-span-1 flex justify-end">
                <button className="w-7 h-7 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center">
                  <MoreVertical className="w-3.5 h-3.5 text-slate-400" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}

// ─── Settings Screen ──────────────────────────────────────────────────────────
function SettingsScreen() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [slackAlerts, setSlackAlerts] = useState(false);

  return (
    <PageWrapper>
      <div><h1 className="text-2xl font-bold">Workspace Settings</h1><p className="text-sm text-slate-500 mt-0.5">Venpep Agency workspace configuration</p></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-4">
          <SettingsCard title="Agency Details" subtitle="Name, industry, and preferences" icon={<Building2 className="w-4 h-4 text-slate-500" />}>
            <div className="space-y-3">
              <div><label className="text-xs font-bold text-slate-700 mb-1.5 block">Agency Name</label><input type="text" defaultValue="Venpep Agency" className="w-full h-9 px-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/20" /></div>
              <div><label className="text-xs font-bold text-slate-700 mb-1.5 block">Industry</label><select className="w-full h-9 px-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/20 bg-white"><option>Digital Marketing Agency</option><option>Growth Agency</option><option>Performance Marketing</option></select></div>
              <div><label className="text-xs font-bold text-slate-700 mb-1.5 block">Timezone</label><select className="w-full h-9 px-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/20 bg-white"><option>UTC+5:30 — India</option><option>UTC+0 — London</option><option>UTC-5 — New York</option></select></div>
              <button onClick={() => toast.success('Agency settings saved!')} className="w-full h-9 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 transition-colors">Save Changes</button>
            </div>
          </SettingsCard>

          <SettingsCard title="Notifications" subtitle="Alert preferences and delivery" icon={<Bell className="w-4 h-4 text-slate-500" />}>
            {[
              { k: 'email', label: 'Email alerts', sub: 'Campaign performance notifications', val: emailAlerts, set: setEmailAlerts },
              { k: 'slack', label: 'Slack integration', sub: 'Push alerts to Slack', val: slackAlerts, set: setSlackAlerts },
            ].map(item => (
              <div key={item.k} className="flex items-center justify-between py-2.5">
                <div><p className="text-sm font-semibold text-slate-900">{item.label}</p><p className="text-xs text-slate-400">{item.sub}</p></div>
                <div onClick={() => { item.set(!item.val); toast.success(`${item.label} ${!item.val ? 'enabled' : 'disabled'}`); }}
                  className={`w-10 h-6 rounded-full cursor-pointer transition-colors relative ${item.val ? 'bg-slate-900' : 'bg-slate-200'}`}>
                  <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${item.val ? 'left-[18px]' : 'left-0.5'}`}></div>
                </div>
              </div>
            ))}
          </SettingsCard>
        </div>

        <div className="space-y-4">
          <SettingsCard title="Client Management" subtitle="Manage client accounts and access" icon={<Briefcase className="w-4 h-4 text-slate-500" />}>
            {CLIENTS.map(client => (
              <div key={client.id} className={`flex items-center gap-3 p-3 rounded-xl border ${client.lightBg} ${client.lightBorder}`}>
                <ClientAvatar client={client} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-bold ${client.textColor} truncate`}>{client.name}</p>
                  <p className="text-[10px] text-slate-400">{client.retainer} · {client.accountManager}</p>
                </div>
                <button className="w-7 h-7 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 flex items-center justify-center"><Settings className="w-3 h-3 text-slate-500" /></button>
              </div>
            ))}
            <button className="w-full h-8 border-2 border-dashed border-slate-200 rounded-xl text-xs font-semibold text-slate-400 hover:border-slate-400 hover:text-slate-600 transition-colors flex items-center justify-center gap-1.5">
              <Plus className="w-3.5 h-3.5" /> Add New Client
            </button>
          </SettingsCard>

          <SettingsCard title="Billing" subtitle="Plan and subscription" icon={<CreditCard className="w-4 h-4 text-slate-500" />}>
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 mb-3">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-bold text-slate-900">Agency Plan</p>
                <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-lg border border-amber-200">Free</span>
              </div>
              <p className="text-xs text-slate-500">{clients.length} clients · All core features</p>
            </div>
            <button onClick={() => toast.info('Upgrade page coming soon!')} className="w-full h-9 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl text-sm font-bold hover:opacity-90 transition-opacity">
              Upgrade to Pro Agency
            </button>
          </SettingsCard>
        </div>
      </div>
    </PageWrapper>
  );
}

function SettingsCard({ title, subtitle, icon, children }: any) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
        <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center">{icon}</div>
        <div><h3 className="text-sm font-bold text-slate-900">{title}</h3><p className="text-[11px] text-slate-400">{subtitle}</p></div>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

// ─── Notifications Screen ──────────────────────────────────────────────────────
function NotificationsScreen() {
  const [items, setItems] = useState([
    { id: 1, type: 'alert', clientId: 'orbit', title: 'Orbit SaaS — Critical alert', message: 'APAC Retargeting CTR dropped 32% in last 7 days. Creative fatigue at 6.8× frequency.', time: '2 hours ago', read: false },
    { id: 2, type: 'warning', clientId: 'finedge', title: 'FinEdge — Budget threshold', message: 'Brand Search campaign reached 80% of monthly budget ($12.1k of $15k).', time: '3 hours ago', read: false },
    { id: 3, type: 'success', clientId: 'nova', title: 'Nova Sportswear — Scale opportunity', message: 'Summer Sale Lookalike hitting 5.8× ROAS — 42% above target. Ready to scale.', time: '5 hours ago', read: false },
    { id: 4, type: 'success', clientId: 'bloombox', title: 'BloomBox — TikTok surge', message: 'Unboxing UGC campaign ROAS jumped to 5.2× with +21% week-over-week growth.', time: '1 day ago', read: true },
    { id: 5, type: 'info', clientId: null, title: 'Agency — Weekly report ready', message: 'Your weekly agency performance digest is ready. Total spend: $114.8k across 4 clients.', time: '2 days ago', read: true },
  ]);

  const markAll = () => { setItems(items.map(i => ({ ...i, read: true }))); toast.success('All marked as read'); };
  const typeIcon: any = { alert: <AlertTriangle className="w-4 h-4 text-red-600" />, warning: <AlertCircle className="w-4 h-4 text-amber-600" />, success: <TrendingUp className="w-4 h-4 text-emerald-600" />, info: <Zap className="w-4 h-4 text-blue-600" /> };
  const typeBg: any = { alert: 'bg-red-50', warning: 'bg-amber-50', success: 'bg-emerald-50', info: 'bg-blue-50' };
  const typeBar: any = { alert: 'border-l-red-500', warning: 'border-l-amber-500', success: 'border-l-emerald-500', info: 'border-l-blue-500' };

  return (
    <PageWrapper>
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold">Notifications</h1><p className="text-sm text-slate-500 mt-0.5">{items.filter(n => !n.read).length} unread</p></div>
        {items.some(n => !n.read) && <button onClick={markAll} className="text-sm font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"><CheckCircle className="w-4 h-4" />Mark all read</button>}
      </div>
      <div className="space-y-3">
        {items.map(n => {
          const client = n.clientId ? CLIENTS.find(c => c.id === n.clientId) : null;
          return (
            <div key={n.id} onClick={() => setItems(items.map(i => i.id === n.id ? { ...i, read: true } : i))}
              className={`bg-white rounded-2xl border border-slate-200 p-5 cursor-pointer hover:border-slate-300 transition-all shadow-sm ${!n.read ? `border-l-4 ${typeBar[n.type]}` : 'opacity-60'}`}>
              <div className="flex gap-4">
                <div className={`w-9 h-9 rounded-xl ${typeBg[n.type]} flex items-center justify-center flex-shrink-0`}>{typeIcon[n.type]}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      {client && <ClientBadge client={client} />}
                      <h3 className="text-sm font-bold text-slate-900">{n.title}</h3>
                    </div>
                    <span className="text-xs text-slate-400 flex-shrink-0">{n.time}</span>
                  </div>
                  <p className="text-sm text-slate-500">{n.message}</p>
                </div>
                {!n.read && <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>}
              </div>
            </div>
          );
        })}
      </div>
    </PageWrapper>
  );
}

// ─── Modals ────────────────────────────────────────────────────────────────────
function CampaignModal({ show, onClose, campaign, clients, activeClientId, onSave }: any) {
  const [formData, setFormData] = useState({ name: '', clientId: activeClientId || clients[0]?.id, channel: 'Meta', budget: 10000, status: 'healthy', active: true });
  useEffect(() => { setFormData(campaign ? campaign : { name: '', clientId: activeClientId || clients[0]?.id, channel: 'Meta', budget: 10000, status: 'healthy', active: true }); }, [campaign, show]);
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <div><h2 className="text-base font-bold">{campaign ? 'Edit Campaign' : 'New Campaign'}</h2><p className="text-xs text-slate-400 mt-0.5">Configure campaign settings</p></div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center"><X className="w-4 h-4 text-slate-500" /></button>
        </div>
        <div className="space-y-3.5">
          <div><label className="text-xs font-bold text-slate-700 mb-1.5 block">Client *</label>
            <select value={formData.clientId} onChange={e => setFormData({ ...formData, clientId: e.target.value })} className="w-full h-10 px-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/20 bg-white">
              {clients.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div><label className="text-xs font-bold text-slate-700 mb-1.5 block">Campaign Name *</label>
            <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full h-10 px-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/20" placeholder="e.g. Summer Sale — Lookalike" />
          </div>
          <div><label className="text-xs font-bold text-slate-700 mb-1.5 block">Platform</label>
            <select value={formData.channel} onChange={e => setFormData({ ...formData, channel: e.target.value })} className="w-full h-10 px-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/20 bg-white">
              <option value="Meta">📘 Meta Ads</option><option value="Google">🔍 Google Ads</option><option value="LinkedIn">💼 LinkedIn Ads</option><option value="TikTok">🎵 TikTok Ads</option>
            </select>
          </div>
          <div><label className="text-xs font-bold text-slate-700 mb-1.5 block">Budget (USD)</label>
            <div className="relative"><span className="absolute left-3 top-2.5 text-sm text-slate-400">$</span>
              <input type="number" value={formData.budget} onChange={e => setFormData({ ...formData, budget: parseInt(e.target.value) })} className="w-full h-10 pl-7 pr-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/20" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={onClose} className="flex-1 h-10 border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancel</button>
            <button onClick={() => { if (!formData.name.trim()) { toast.error('Please enter a campaign name'); return; } onSave(campaign ? formData : { ...formData, spend: 0, roas: 0, ctr: 0, cpm: 0, conv: 0, change: 0, impressions: 0, clicks: 0, frequency: 0 }); }} className="flex-1 h-10 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800">
              {campaign ? 'Update' : 'Create Campaign'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function DashboardModal({ show, onClose, clients, activeClientId, onSave }: any) {
  const [formData, setFormData] = useState({ name: '', description: '', clientId: activeClientId || clients[0]?.id, widgets: 6, schedule: null, updated: 'Just now', recipients: 0, favorite: false });
  useEffect(() => { if (!show) setFormData({ name: '', description: '', clientId: activeClientId || clients[0]?.id, widgets: 6, schedule: null, updated: 'Just now', recipients: 0, favorite: false }); }, [show]);
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold">Create Dashboard</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center"><X className="w-4 h-4 text-slate-500" /></button>
        </div>
        <div className="space-y-3.5">
          <div><label className="text-xs font-bold text-slate-700 mb-1.5 block">Client *</label>
            <select value={formData.clientId} onChange={e => setFormData({ ...formData, clientId: e.target.value })} className="w-full h-10 px-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/20 bg-white">
              {clients.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div><label className="text-xs font-bold text-slate-700 mb-1.5 block">Dashboard Name *</label>
            <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full h-10 px-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/20" placeholder="e.g. Weekly Executive Summary" />
          </div>
          <div><label className="text-xs font-bold text-slate-700 mb-1.5 block">Description</label>
            <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full h-16 px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/20 resize-none" placeholder="What does this dashboard track?" />
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={onClose} className="flex-1 h-10 border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancel</button>
            <button onClick={() => { if (!formData.name.trim()) { toast.error('Please enter a name'); return; } onSave({ ...formData, color: 'from-slate-50 to-slate-100' }); }} className="flex-1 h-10 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800">Create Dashboard</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ClientModal({ show, onClose, onSave }: any) {
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    industry: '',
    websiteLink: '',
    email: ''
  });

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Add New Client</h2>
            <p className="text-sm text-slate-500 mt-0.5">Initialize a new client account in MarketIQ</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center transition-colors"><X className="w-5 h-5 text-slate-500" /></button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1.5 block">Company Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={e => {
                const name = e.target.value;
                const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                setFormData({ ...formData, name, slug });
              }}
              className="w-full h-11 px-4 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-all"
              placeholder="e.g. Acme Corporation"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1.5 block">Slug / ID *</label>
              <input
                type="text"
                value={formData.slug}
                onChange={e => setFormData({ ...formData, slug: e.target.value })}
                className="w-full h-11 px-4 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-all"
                placeholder="acme-corp"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1.5 block">Industry</label>
              <input
                type="text"
                value={formData.industry}
                onChange={e => setFormData({ ...formData, industry: e.target.value })}
                className="w-full h-11 px-4 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-all"
                placeholder="e.g. Manufacturing"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1.5 block">Website URL</label>
            <input
              type="url"
              value={formData.websiteLink}
              onChange={e => setFormData({ ...formData, websiteLink: e.target.value })}
              className="w-full h-11 px-4 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-all"
              placeholder="https://acme.com"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1.5 block">Contact Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              className="w-full h-11 px-4 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-all"
              placeholder="contact@acme.com"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button onClick={onClose} className="flex-1 h-12 border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
            <button
              onClick={() => {
                if (!formData.name.trim() || !formData.slug.trim()) {
                  toast.error('Name and Slug are required');
                  return;
                }
                onSave(formData);
              }}
              className="flex-1 h-12 bg-slate-900 text-white rounded-2xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10"
            >
              Initialize Client
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ReportModal({ show, onClose }: any) {
  const [name, setName] = useState('');
  const [freq, setFreq] = useState('Weekly');
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5"><h2 className="text-base font-bold">Create Report</h2><button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center"><X className="w-4 h-4 text-slate-500" /></button></div>
        <div className="space-y-3.5">
          <div><label className="text-xs font-bold text-slate-700 mb-1.5 block">Report Name *</label><input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full h-10 px-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/20" placeholder="e.g. Nova Weekly Summary" /></div>
          <div><label className="text-xs font-bold text-slate-700 mb-1.5 block">Frequency</label><select value={freq} onChange={e => setFreq(e.target.value)} className="w-full h-10 px-3 text-sm border border-slate-200 rounded-xl focus:outline-none bg-white"><option>Daily</option><option>Weekly</option><option>Monthly</option></select></div>
          <div className="flex gap-3 pt-2">
            <button onClick={onClose} className="flex-1 h-10 border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancel</button>
            <button onClick={() => { if (!name.trim()) { toast.error('Enter report name'); return; } toast.success(`Report "${name}" created!`); setName(''); onClose(); }} className="flex-1 h-10 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800">Create</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function InviteModal({ show, onClose }: any) {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Analyst');
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5"><h2 className="text-base font-bold">Invite Team Member</h2><button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center"><X className="w-4 h-4 text-slate-500" /></button></div>
        <div className="space-y-3.5">
          <div><label className="text-xs font-bold text-slate-700 mb-1.5 block">Email *</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full h-10 px-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/20" placeholder="colleague@venpep.com" /></div>
          <div><label className="text-xs font-bold text-slate-700 mb-1.5 block">Role</label>
            <div className="grid grid-cols-2 gap-2">
              {[{ r: 'Analyst', d: 'View & export' }, { r: 'Account Manager', d: 'Manage clients' }, { r: 'Admin', d: 'Full access' }, { r: 'Viewer', d: 'Read only' }].map(item => (
                <button key={item.r} onClick={() => setRole(item.r)} className={`p-2.5 rounded-xl border text-left transition-all ${role === item.r ? 'border-slate-900 bg-slate-50' : 'border-slate-200 hover:border-slate-300'}`}>
                  <p className="text-xs font-bold text-slate-900">{item.r}</p><p className="text-[10px] text-slate-400">{item.d}</p>
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={onClose} className="flex-1 h-10 border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancel</button>
            <button onClick={() => { if (!email.includes('@')) { toast.error('Valid email required'); return; } toast.success(`Invite sent to ${email}!`); setEmail(''); onClose(); }} className="flex-1 h-10 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800">Send Invite</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Utility ──────────────────────────────────────────────────────────────────
function MetricCard({ icon, label, sublabel, sub, value, change, pos, subtext, color }: any) {
  const colorMap: any = { blue: 'bg-blue-50 text-blue-600', emerald: 'bg-emerald-50 text-emerald-600', violet: 'bg-violet-50 text-violet-600', amber: 'bg-amber-50 text-amber-600' };
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 hover:shadow-md transition-all shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-9 h-9 rounded-xl ${colorMap[color] || 'bg-slate-50 text-slate-500'} flex items-center justify-center`}>{icon}</div>
        {change && <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg ${pos !== false ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>{pos !== false ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}{change}</div>}
      </div>
      <p className="text-2xl font-bold font-['JetBrains_Mono'] text-slate-900 mb-0.5">{value}</p>
      <p className="text-xs font-bold text-slate-700">{label}</p>
      {(sublabel || sub || subtext) && <p className="text-[11px] text-slate-400 mt-0.5">{sublabel || sub || subtext}</p>}
    </div>
  );
}

function StatusBadge({ status, small }: { status: string; small?: boolean }) {
  const cfg: any = {
    healthy: { cls: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: <CheckCircle className="w-3 h-3" />, label: 'Healthy' },
    warning: { cls: 'bg-amber-50 text-amber-700 border-amber-200', icon: <AlertTriangle className="w-3 h-3" />, label: 'At Risk' },
    critical: { cls: 'bg-red-50 text-red-700 border-red-200', icon: <AlertTriangle className="w-3 h-3" />, label: 'Critical' },
  };
  const c = cfg[status] || cfg.healthy;
  return (
    <span className={`inline-flex items-center gap-1 rounded-lg border font-bold ${small ? 'px-1.5 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'} ${c.cls}`}>
      {c.icon}{c.label}
    </span>
  );
}

function PlatformDot({ platform, size = 'sm' }: { platform: string; size?: 'sm' | 'md' | 'lg' }) {
  const colors: any = { Meta: 'bg-blue-500', Google: 'bg-emerald-500', LinkedIn: 'bg-indigo-500', TikTok: 'bg-pink-500' };
  const sz: any = { sm: 'w-2 h-2', md: 'w-2.5 h-2.5', lg: 'w-3 h-3' };
  return <span className={`${sz[size]} rounded-full flex-shrink-0 ${colors[platform] || 'bg-slate-400'}`}></span>;
}

// ─── Login Screen ──────────────────────────────────────────────────────────────
function LoginScreen({ onSuccess }: { onSuccess: (token: string, email: string, tenantId?: string, userId?: string) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rememberMe, setRememberMe] = useState(false);

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // 1. PLACEHOLDER FOR FUTURE API
  // Replace this function with your real GraphQL/Rest call later
  const handleLoginApi = async (email: string, password: string): Promise<{ success: boolean; token?: string; tenantId?: string; userId?: string; message?: string }> => {
    try {
      const response = await fetch(LOGIN_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: `
            mutation Login($email: String!, $password: String!) {
              login(email: $email, password: $password) {
                success
                token
                user {
                  id
                  email
                  role
                }
                tenant {
                  id
                  name
                  slug
                }
              }
            }
          `,
          variables: { email, password },
        }),
      });

      const result = await response.json();

      if (result.errors) {
        return { success: false, message: result.errors[0].message };
      }

      const loginData = result.data?.login;
      if (loginData?.success && loginData?.token) {
        return {
          success: true,
          token: loginData.token,
          tenantId: loginData.tenant?.id,
          userId: loginData.user?.id,
          message: 'Login successful'
        };
      } else {
        return {
          success: false,
          message: 'Invalid credentials. Please try again.'
        };
      }
    } catch (err) {
      return {
        success: false,
        message: `Server unreachable. Please check if the backend is running at ${LOGIN_API_URL}`
      };
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Password is required.');
      return;
    }

    setLoading(true);

    try {
      // Call our modular API function
      const result = await handleLoginApi(email, password);

      if (result.success && result.token) {
        toast.success('Login successfully');
        onSuccess(result.token, email, result.tenantId, result.userId);
      } else {
        setError(result.message || 'Login failed');
      }
    } catch (err: any) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 selection:bg-slate-900 selection:text-white">
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-[400px] relative"
      >
        <div className="bg-white rounded-3xl border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
          <div className="p-8 pb-10" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-slate-900/20">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">Welcome Back</h1>
              <p className="text-sm text-slate-500 mt-1">Login to continue</p>
            </div>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-6 p-3 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3"
                >
                  <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <p className="text-xs font-semibold text-red-600 leading-tight">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1.5 block">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400 transition-colors group-focus-within:text-slate-900" />
                  <input
                    autoFocus
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full h-11 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 focus:bg-white transition-all placeholder-slate-300"
                    disabled={loading}
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between ml-1 mb-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Password</label>
                  <button type="button" className="text-[10px] font-bold text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-colors">Forgot?</button>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400 transition-colors group-focus-within:text-slate-900" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-11 pl-11 pr-11 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 focus:bg-white transition-all placeholder-slate-300"
                    disabled={loading}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-900 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 py-2">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 border-slate-200 rounded text-slate-900 focus:ring-slate-900/10"
                />
                <label htmlFor="remember" className="text-xs font-semibold text-slate-500 cursor-pointer">Remember me</label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-slate-900/10 flex items-center justify-center gap-2 group active:scale-[0.98]"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    Login
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="border-t border-slate-100 p-4 bg-slate-50 text-center">
            <p className="text-[10px] text-slate-400 font-medium">© 2026 Venpep Solutions. All rights reserved.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
