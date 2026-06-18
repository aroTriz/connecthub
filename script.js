// ===== DATA =====
const seedPosts = [
  {
    id: 'p1',
    author: 'Alex Rivera',
    avatar: 'A',
    color: '#e63946',
    time: '2h',
    text: 'Just finished building my first full-stack app with Laravel and Vue! 🚀 The journey was tough but so worth it. Anyone else working on something exciting?',
    image: null,
    likes: 24,
    liked: false,
    comments: [
      { author: 'Sofia Chen', text: 'That\'s awesome! What did you build?', avatar: 'S' },
      { author: 'Marcus Tan', text: 'Congrats man! Laravel + Vue is a killer combo 💪', avatar: 'M' }
    ]
  },
  {
    id: 'p2',
    author: 'Sofia Chen',
    avatar: 'S',
    color: '#42b72a',
    time: '4h',
    text: 'New UI design concept I\'ve been working on. Clean, minimal, and fully accessible. WCAG 2.2 AA compliant from the ground up. Thoughts? 🎨',
    image: null,
    likes: 18,
    liked: false,
    comments: [
      { author: 'Tris', text: 'This is clean! Love the color palette', avatar: 'T' }
    ]
  },
  {
    id: 'p3',
    author: 'Marcus Tan',
    avatar: 'M',
    color: '#f7b928',
    time: '6h',
    text: 'Hot take: TypeScript isn\'t just JavaScript with types — it\'s a completely different mindset for building reliable software. The type system pays for itself after the first 1000 lines.',
    image: null,
    likes: 42,
    liked: false,
    comments: []
  },
  {
    id: 'p4',
    author: 'Jamie Park',
    avatar: 'J',
    color: '#764ba2',
    time: '8h',
    text: 'Team outing today! Great food, great people, great vibes. Sometimes you need to step away from the code and just enjoy life. 🌴',
    image: null,
    likes: 31,
    liked: false,
    comments: [
      { author: 'Alex Rivera', text: 'Looks like a blast! Where is this?', avatar: 'A' },
      { author: 'Jamie Park', text: '@Alex — Sentosa! Best seafood spot', avatar: 'J' }
    ]
  }
];

// ===== STATE =====
let currentUser = null;
let posts = [];

// ===== INIT =====
function init() {
  const saved = localStorage.getItem('ch_posts');
  if (saved) {
    posts = JSON.parse(saved);
  } else {
    posts = JSON.parse(JSON.stringify(seedPosts));
    savePosts();
  }
}
init();

function savePosts() {
  localStorage.setItem('ch_posts', JSON.stringify(posts));
}

// ===== AUTH =====
function handleLogin() {
  const email = document.getElementById('loginEmail').value;
  const pass = document.getElementById('loginPass').value;
  const error = document.getElementById('loginError');

  if (!email || !pass || pass.length < 3) {
    error.textContent = 'Invalid credentials. Try again.';
    error.classList.add('show');
    return;
  }

  error.classList.remove('show');
  currentUser = { name: 'Tris', avatar: 'T', email };
  enterApp();
}

function handleSignup() {
  alert('📝 Sign up feature coming soon! For now, just enter any email and password to log in.');
}

function enterApp() {
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('mainApp').style.display = 'block';
  document.getElementById('navName').textContent = currentUser.name;
  document.getElementById('sidebarName').textContent = currentUser.name;
  document.getElementById('menuName').textContent = currentUser.name;
  renderFeed();
}

function handleLogout() {
  if (confirm('Log out of ConnectHub?')) {
    currentUser = null;
    document.getElementById('mainApp').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('profileMenu').style.display = 'none';
  }
}

// ===== NAV =====
function switchTab(tab) {
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab' + tab.charAt(0).toUpperCase() + tab.slice(1)).classList.add('active');
}

function toggleProfileMenu() {
  const menu = document.getElementById('profileMenu');
  menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
}

function showNotifications() {
  alert('🔔 No new notifications right now.');
}

// Close menus on outside click
document.addEventListener('click', function(e) {
  const menu = document.getElementById('profileMenu');
  if (!e.target.closest('.nav-profile') && !e.target.closest('.profile-menu')) {
    if (menu) menu.style.display = 'none';
  }
});

// ===== POSTS =====
function handleCreatePost() {
  const input = document.getElementById('postInput');
  const text = input.textContent.trim();
  if (!text) {
    alert('Write something to share!');
    return;
  }

  const newPost = {
    id: 'p' + Date.now(),
    author: currentUser.name,
    avatar: currentUser.avatar,
    color: '#1877f2',
    time: 'Just now',
    text: text,
    image: null,
    likes: 0,
    liked: false,
    comments: []
  };

  posts.unshift(newPost);
  savePosts();
  renderFeed();
  input.textContent = '';
  document.getElementById('postInput').blur();
}

function toggleLike(postId) {
  const post = posts.find(p => p.id === postId);
  if (post) {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    savePosts();
    renderFeed();
  }
}

function submitComment(postId) {
  const input = document.getElementById('commentInput_' + postId);
  const text = input.value.trim();
  if (!text) return;

  const post = posts.find(p => p.id === postId);
  if (post) {
    post.comments.push({
      author: currentUser.name,
      text: text,
      avatar: currentUser.avatar
    });
    savePosts();
    renderFeed();
  }
}

function handleCommentKey(e, postId) {
  if (e.key === 'Enter') {
    e.preventDefault();
    submitComment(postId);
  }
}

function deletePost(postId) {
  if (!confirm('Delete this post?')) return;
  posts = posts.filter(p => p.id !== postId);
  savePosts();
  renderFeed();
}

// ===== RENDER =====
function renderFeed() {
  const feed = document.getElementById('postsFeed');
  feed.innerHTML = '';

  if (posts.length === 0) {
    feed.innerHTML = '<div class="post-card" style="padding:40px;text-align:center;color:#65676b;">No posts yet. Be the first to share something! 🎉</div>';
    return;
  }

  posts.forEach(post => {
    const card = document.createElement('div');
    card.className = 'post-card';
    card.innerHTML = `
      <div class="post-header">
        <div class="avatar-sm" style="background:${post.color}">${post.avatar}</div>
        <div class="post-header-info">
          <div class="post-header-name">${escapeHtml(post.author)}</div>
          <div class="post-header-time">${post.time} · <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" style="vertical-align:middle;"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm5 16l-6.5-4.5V7H12v5.5l5.5 3.5-1.5 2z"/></svg></div>
        </div>
        <div class="post-header-more" onclick="deletePost('${post.id}')" title="Delete post">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>
        </div>
      </div>
      <div class="post-body">${escapeHtml(post.text)}</div>
      ${post.image ? `<div style="margin-bottom:12px;"><img src="${post.image}" alt="Post image" style="width:100%;max-height:400px;object-fit:cover;"></div>` : ''}
      <div class="post-stats">
        <div class="post-stats-left">
          <div class="post-like-icon ${post.liked ? 'loved' : ''}">${post.liked ? '❤️' : '👍'}</div>
          <span>${post.likes > 0 ? post.likes : ''} ${post.likes > 0 ? (post.likes === 1 ? 'person' : 'people') : ''}</span>
        </div>
        <div>${post.comments.length} comments</div>
      </div>
      <div class="post-action-bar">
        <div class="post-action-btn ${post.liked ? 'liked' : ''}" onclick="toggleLike('${post.id}')">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="${post.liked ? '#1877f2' : 'currentColor'}"><path d="M14 9V5c0-1.1-.9-2-2-2h-1c-.55 0-1 .45-1 1v1L7 9c-.33.33-.56.75-.71 1.19L5.06 14.5c-.06.25-.06.5-.06.75V18c0 1.1.9 2 2 2h8.01c.95 0 1.78-.64 1.97-1.56l1.45-5.8c.11-.44.03-.89-.22-1.26-.25-.36-.65-.58-1.08-.58H16l-3.6-2.1c-.16-.1-.33-.15-.5-.18z"/></svg>
          <span>${post.liked ? 'Liked' : 'Like'}</span>
        </div>
        <div class="post-action-btn" onclick="document.getElementById('commentInput_${post.id}').focus()">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18z"/></svg>
          <span>Comment</span>
        </div>
        <div class="post-action-btn">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/></svg>
          <span>Share</span>
        </div>
      </div>
      <div class="post-comments">
        ${post.comments.map(c => `
          <div class="comment">
            <div class="avatar-xs" style="background:${c.avatar === 'T' ? '#1877f2' : '#65676b'}">${c.avatar}</div>
            <div class="comment-body">
              <div class="comment-name">${escapeHtml(c.author)}</div>
              <div class="comment-text">${escapeHtml(c.text)}</div>
            </div>
          </div>
        `).join('')}
        <div class="comment-input-wrap">
          <div class="avatar-xs" style="background:#1877f2;">${currentUser ? currentUser.avatar : 'T'}</div>
          <input type="text" class="comment-input" id="commentInput_${post.id}" placeholder="Write a comment..." onkeydown="handleCommentKey(event, '${post.id}')">
        </div>
      </div>
    `;
    feed.appendChild(card);
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Handle Enter key on login
document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && document.getElementById('loginScreen').style.display !== 'none') {
    handleLogin();
  }
});
