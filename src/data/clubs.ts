export interface Club {
  id: string;
  nameZh: string;
  nameTw: string;
  nameEn: string;
  groupNameZh: string;
  groupNameTw: string;
  groupNameEn: string;
  directorZh: string;
  directorTw: string;
  directorEn: string;
  directorEmail?: string;
  directorEmailAlt?: string;
  descZh: string;
  descTw: string;
  descEn: string;
  notesZh?: string;
  notesTw?: string;
  notesEn?: string;
  icon: string;
  emoji: string;
  colorBadge: string;
  route: string;
  memberCount?: string;
}

export const CLUBS_DATA: Club[] = [
  {
    id: 'guandan',
    nameZh: '掼蛋俱乐部',
    nameTw: '掼蛋俱樂部',
    nameEn: 'Guandan Club',
    groupNameZh: '北加硅谷掼蛋俱乐部',
    groupNameTw: '北加矽谷掼蛋俱樂部',
    groupNameEn: 'NorCal Silicon Valley Guandan Club',
    directorZh: '李泉 Tracy Li (俱乐部主席)',
    directorTw: '李泉 Tracy Li (俱樂部主席)',
    directorEn: 'Tracy Li (Club President)',
    directorEmail: 'tracy@nacuaa.ai',
    descZh: '定期举办线上线下掼蛋友谊赛与智力赛事，以牌会友，切磋牌艺，增进校友情谊。',
    descTw: '定期舉辦線上線下掼蛋友誼賽與智力賽事，以牌會友，切磋牌藝，增進校友情誼。',
    descEn: 'Regular online and offline Guandan tournaments, friendly matches, and strategic card game socials.',
    icon: 'fa-solid fa-layer-group',
    emoji: '🎴',
    colorBadge: 'bg-purple-600/10 text-purple-400 border-purple-500/20',
    route: '/guandan/'
  },
  {
    id: 'pickleball',
    nameZh: '匹克球俱乐部',
    nameTw: '匹克球俱樂部',
    nameEn: 'Pickleball Club',
    groupNameZh: '北加硅谷匹克球俱乐部',
    groupNameTw: '北加矽谷匹克球俱樂部',
    groupNameEn: 'NorCal Silicon Valley Pickleball Club',
    directorZh: '舒丽湘 Susan SHU (俱乐部主席)',
    directorTw: '舒麗湘 Susan SHU (俱樂部主席)',
    directorEn: 'Susan SHU (Club President)',
    descZh: '推广热门匹克球运动，组织初学者零基础教学、双打畅打与校友匹克球联赛。',
    descTw: '推廣熱門匹克球運動，組織初學者零基礎教學、雙打暢打與校友匹克球聯賽。',
    descEn: 'Promoting pickleball with beginner coaching, open doubles play, and cross-alumni tournaments.',
    icon: 'fa-solid fa-table-tennis-paddle-ball',
    emoji: '🏓',
    colorBadge: 'bg-amber-600/10 text-amber-400 border-amber-500/20',
    route: '/pickleball/'
  },
  {
    id: 'tennis',
    nameZh: '网球俱乐部',
    nameTw: '網球俱樂部',
    nameEn: 'Tennis Club',
    groupNameZh: '网球俱乐部',
    groupNameTw: '網球俱樂部',
    groupNameEn: 'Tennis Club',
    directorZh: 'Wenhai Zheng (俱乐部总监)',
    directorTw: 'Wenhai Zheng (俱樂部總監)',
    directorEn: 'Wenhai Zheng (Club Director)',
    descZh: '汇聚网球爱好者，定期组织拉球练习、友谊比赛与校友双打联谊。',
    descTw: '彙聚網球愛好者，定期組織拉球練習、友誼比賽與校友雙打聯誼。',
    descEn: 'Bringing together tennis lovers for drills, friendly sparring, and doubles games.',
    icon: 'fa-solid fa-baseball',
    emoji: '🎾',
    colorBadge: 'bg-cyan-600/10 text-cyan-400 border-cyan-500/20',
    route: '/tennis/'
  }
];
