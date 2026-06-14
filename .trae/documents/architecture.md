# 多语种在线教育平台 技术架构文档

## 1. Architecture Design

```mermaid
graph TB
    subgraph Frontend["前端 (React + Vite)"]
        A1["Pages 页面层"]
        A2["Components 组件层"]
        A3["Store 状态管理(Zustand)"]
        A4["Utils 工具层"]
        A5["Router 路由层"]
    end

    subgraph Backend["后端服务 (Express + Supabase)"]
        B1["Auth 认证服务"]
        B2["Course 课程服务"]
        B3["Learning 学习服务"]
        B4["Community 社区服务"]
        B5["Achievement 成就服务"]
    end

    subgraph Data["数据层"]
        C1["Supabase DB (PostgreSQL)"]
        C2["Supabase Storage"]
        C3["LocalStorage 客户端缓存"]
    end

    subgraph External["外部服务"]
        D1["Web Speech API (语音朗读)"]
        D2["MediaRecorder API (录音)"]
    end

    A1 --> A2
    A1 --> A3
    A1 --> A5
    A2 --> A4
    A3 --> B1
    A3 --> B2
    A3 --> B3
    A3 --> B4
    A3 --> B5
    B1 --> C1
    B2 --> C1
    B2 --> C2
    B3 --> C1
    B4 --> C1
    B5 --> C1
    A2 --> D1
    A2 --> D2
    A3 --> C3
```

## 2. Technology Description

- **前端框架**: React@18 + TypeScript + Vite@5
- **样式方案**: TailwindCSS@3 + CSS Variables
- **状态管理**: Zustand (轻量级状态管理)
- **路由**: react-router-dom@6
- **图表**: Recharts (数据可视化)
- **图标**: lucide-react
- **后端框架**: Express@4 + TypeScript
- **数据库**: Supabase (PostgreSQL) + LocalStorage (演示用本地存储)
- **音频处理**: Web Speech API + MediaRecorder API
- **技术原则**: 纯前端优先，后端服务为可选增强。首次启动自动初始化演示数据，无需配置数据库即可完整体验所有功能。

## 3. Route Definitions

| Route | Purpose | Auth Required |
|-------|---------|---------------|
| / | 首页 - 学习概览与推荐 | 可选 |
| /courses | 课程中心 - 分级课程列表 | 可选 |
| /courses/:id | 课程详情 - 课程大纲与学习 | 是 |
| /learn/vocabulary | 单词记忆 - 闪卡与测试 | 是 |
| /learn/grammar | 语法练习 - 语法点训练 | 是 |
| /learn/speaking | 口语跟读 - 录音对比评分 | 是 |
| /learn/listening | 听力训练 - 音频理解训练 | 是 |
| /progress | 学习进度 - 统计图表与日历 | 是 |
| /recommendations | 个性化推荐 - 智能学习路径 | 是 |
| /community | 社区首页 - 帖子列表 | 可选 |
| /community/posts/:id | 帖子详情 - 评论互动 | 是 |
| /achievements | 成就大厅 - 徽章与排行榜 | 是 |
| /login | 用户登录 | 否 |
| /register | 用户注册 | 否 |
| /profile | 个人中心 - 资料与偏好 | 是 |

## 4. API Definitions

### 4.1 类型定义

```typescript
// 用户相关
interface User {
  id: string;
  email: string;
  nickname: string;
  avatar?: string;
  targetLanguage: 'en' | 'ja' | 'ko';
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  points: number;
  streak: number;
  totalMinutes: number;
  createdAt: string;
}

interface AuthResponse {
  user: User;
  token: string;
}

// 课程相关
interface Course {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  language: 'en' | 'ja' | 'ko';
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  duration: number;
  students: number;
  rating: number;
  teacher: Teacher;
  chapters: Chapter[];
}

interface Teacher {
  id: string;
  name: string;
  avatar: string;
  bio: string;
}

interface Chapter {
  id: string;
  title: string;
  lessons: Lesson[];
}

interface Lesson {
  id: string;
  title: string;
  duration: number;
  type: 'video' | 'reading' | 'exercise';
  completed: boolean;
}

// 学习模块相关
interface Word {
  id: string;
  text: string;
  phonetic: string;
  translation: string;
  example: string;
  exampleTranslation: string;
  language: 'en' | 'ja' | 'ko';
  level: string;
  mastered: boolean;
  reviewCount: number;
}

interface GrammarQuestion {
  id: string;
  point: string;
  explanation: string;
  examples: string[];
  question: string;
  options: string[];
  correctIndex: number;
}

interface ListeningExercise {
  id: string;
  audioUrl: string;
  transcript: string;
  question: string;
  type: 'choice' | 'fill' | 'dictation';
  options?: string[];
  answer: string;
}

interface SpeakingTask {
  id: string;
  prompt: string;
  targetText: string;
  audioUrl: string;
  difficulty: number;
}

// 进度相关
interface LearningRecord {
  date: string;
  minutes: number;
  lessonsCompleted: number;
  wordsMastered: number;
}

interface SkillAssessment {
  listening: number;
  speaking: number;
  reading: number;
  writing: number;
}

// 社区相关
interface Post {
  id: string;
  author: User;
  title: string;
  content: string;
  language: string;
  tags: string[];
  likes: number;
  comments: Comment[];
  createdAt: string;
  liked: boolean;
}

interface Comment {
  id: string;
  author: User;
  content: string;
  likes: number;
  createdAt: string;
  parentId?: string;
}

// 成就相关
interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: string;
  unlocked: boolean;
  unlockedAt?: string;
}

interface LeaderboardEntry {
  rank: number;
  user: User;
  points: number;
  streak: number;
}
```

### 4.2 API Endpoints

```typescript
// 认证
POST /api/auth/register      → AuthResponse
POST /api/auth/login         → AuthResponse
POST /api/auth/logout        → void
GET  /api/auth/profile       → User
PUT  /api/auth/profile       → User

// 课程
GET  /api/courses?language=&level= → Course[]
GET  /api/courses/:id              → Course
POST /api/courses/:id/enroll       → { success: boolean }
POST /api/lessons/:id/complete     → { points: number }

// 学习模块
GET  /api/learn/vocabulary?language=&count= → Word[]
POST /api/learn/vocabulary/:id/review       → { mastered: boolean }
GET  /api/learn/grammar?language=&level=    → GrammarQuestion[]
POST /api/learn/grammar/:id/submit          → { correct: boolean, explanation: string }
GET  /api/learn/listening?language=&level=  → ListeningExercise[]
GET  /api/learn/speaking?language=&level=   → SpeakingTask[]

// 进度
GET  /api/progress/summary      → { streak, totalMinutes, lessons, words }
GET  /api/progress/records?days= → LearningRecord[]
GET  /api/progress/skills       → SkillAssessment

// 推荐
GET  /api/recommendations       → { courses: Course[], exercises: string[] }

// 社区
GET  /api/community/posts?sort= → Post[]
POST /api/community/posts       → Post
GET  /api/community/posts/:id   → Post
POST /api/community/posts/:id/like    → { likes: number }
POST /api/community/posts/:id/comment → Comment

// 成就
GET  /api/achievements/badges    → Badge[]
GET  /api/achievements/leaderboard → LeaderboardEntry[]
```

## 5. Server Architecture Diagram

```mermaid
graph LR
    subgraph Client["前端"]
        R[React 组件]
    end

    subgraph Server["Express 服务"]
        C[Controller 控制器]
        S[Service 服务层]
        M[Middleware 中间件]
    end

    subgraph Storage["存储层"]
        LS[LocalStorage]
        FS[文件系统/内存]
    end

    R -->|HTTP请求| M
    M -->|认证检查| C
    C -->|业务调用| S
    S -->|数据读写| LS
    S -->|资源读写| FS
    LS -->|返回数据| S
    FS -->|返回资源| S
    S -->|处理结果| C
    C -->|JSON响应| R
```

## 6. Data Model

### 6.1 数据模型图

```mermaid
erDiagram
    USER {
        string id PK
        string email
        string password
        string nickname
        string targetLanguage
        string level
        int points
        int streak
        int totalMinutes
    }

    COURSE {
        string id PK
        string title
        string language
        string level
        int duration
        int students
        float rating
        string teacherId FK
    }

    CHAPTER {
        string id PK
        string title
        string courseId FK
    }

    LESSON {
        string id PK
        string title
        int duration
        string type
        string chapterId FK
    }

    USER_COURSE {
        string userId FK
        string courseId FK
        boolean enrolled
        int progress
    }

    WORD {
        string id PK
        string text
        string translation
        string language
        string level
    }

    USER_WORD {
        string userId FK
        string wordId FK
        boolean mastered
        int reviewCount
    }

    LEARNING_RECORD {
        string id PK
        string userId FK
        string date
        int minutes
        int lessonsCompleted
        int wordsMastered
    }

    POST {
        string id PK
        string userId FK
        string title
        string content
        string language
        int likes
    }

    COMMENT {
        string id PK
        string postId FK
        string userId FK
        string content
        string parentId
    }

    BADGE {
        string id PK
        string name
        string description
        string icon
    }

    USER_BADGE {
        string userId FK
        string badgeId FK
        string unlockedAt
    }

    USER ||--o{ USER_COURSE : "enrolls"
    COURSE ||--o{ USER_COURSE : "has"
    COURSE ||--|{ CHAPTER : "contains"
    CHAPTER ||--|{ LESSON : "includes"
    USER ||--o{ USER_WORD : "studies"
    WORD ||--o{ USER_WORD : "tracked"
    USER ||--o{ LEARNING_RECORD : "has"
    USER ||--o{ POST : "writes"
    POST ||--o{ COMMENT : "has"
    USER ||--o{ COMMENT : "writes"
    USER ||--o{ USER_BADGE : "earns"
    BADGE ||--o{ USER_BADGE : "granted"
```

### 6.2 数据初始化策略

系统在首次加载时通过前端初始化脚本自动生成演示数据：

- **用户数据**: 预置2个演示账号(learner@demo.com / demo123)，自动创建游客默认值
- **课程数据**: 每种语言(英/日/韩)各6门分级课程(A1-C2)
- **单词数据**: 每种语言各200+高频词汇，按等级分组
- **语法数据**: 每等级5-10个核心语法点练习题
- **听力数据**: 每等级3-5段听力材料
- **口语数据**: 每等级3-5个跟读任务
- **社区数据**: 15+篇示例帖子和评论互动
- **成就数据**: 12+枚可获得徽章定义
- **排行榜数据**: 基于演示用户积分自动排序

数据通过浏览器 LocalStorage 持久化存储，刷新页面后学习进度自动保留。
