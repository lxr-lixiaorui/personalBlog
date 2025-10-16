/**
 * 简单的前端路由系统
 */
class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = '';
        
        // 监听哈希变化
        window.addEventListener('hashchange', this.handleRouteChange.bind(this));
        
        // 初始加载时处理路由
        window.addEventListener('load', this.handleRouteChange.bind(this));
    }
    
    // 添加路由
    addRoute(path, callback) {
        this.routes[path] = callback;
        return this;
    }
    
    // 处理路由变化
    handleRouteChange() {
        // 获取当前哈希值，如果为空则默认为首页
        const hash = window.location.hash.slice(1) || '/';
        
        // 查找匹配的路由处理函数
        let routeHandler = this.routes[hash];
        
        // 如果是文章详情页或其他动态路由
        if (!routeHandler) {
            // 检查是否匹配动态路由模式
            const dynamicRoutes = Object.keys(this.routes).filter(route => route.includes(':'));
            
            for (const route of dynamicRoutes) {
                const routeParts = route.split('/');
                const hashParts = hash.split('/');
                
                if (routeParts.length === hashParts.length) {
                    let match = true;
                    const params = {};
                    
                    for (let i = 0; i < routeParts.length; i++) {
                        if (routeParts[i].startsWith(':')) {
                            // 提取参数
                            const paramName = routeParts[i].slice(1);
                            params[paramName] = hashParts[i];
                        } else if (routeParts[i] !== hashParts[i]) {
                            match = false;
                            break;
                        }
                    }
                    
                    if (match) {
                        routeHandler = () => this.routes[route](params);
                        break;
                    }
                }
            }
        }
        
        // 如果找到匹配的路由处理函数，则执行
        if (routeHandler) {
            this.currentRoute = hash;
            routeHandler();
        } else {
            // 未找到路由，显示404页面或重定向到首页
            this.navigateTo('/');
        }
    }
    
    // 导航到指定路由
    navigateTo(path) {
        window.location.hash = path;
    }
}

// 创建路由实例
const router = new Router();

// 定义页面元素
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');

// 更新活动页面和导航链接
function updateActivePageAndNav(pageId) {
    // 隐藏所有页面
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示当前页面
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
    }
    
    // 更新导航链接状态
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + router.currentRoute) {
            link.classList.add('active');
        }
    });
}

// 添加路由
router.addRoute('/', () => {
    updateActivePageAndNav('home-page');
    document.title = '首页 | 个人博客';
});

router.addRoute('/articles', () => {
    updateActivePageAndNav('articles-page');
    document.title = '文章列表 | 个人博客';
    loadArticles();
});

router.addRoute('/articles/:id', (params) => {
    updateActivePageAndNav('article-detail-page');
    document.title = '文章详情 | 个人博客';
    loadArticleDetail(params.id);
});

router.addRoute('/gallery', () => {
    updateActivePageAndNav('gallery-page');
    document.title = '照片集 | 个人博客';
    loadGallery();
});

router.addRoute('/upload', () => {
    updateActivePageAndNav('upload-page');
    document.title = '上传文章 | 个人博客';
});

router.addRoute('/about', () => {
    updateActivePageAndNav('about-page');
    document.title = '关于我 | 个人博客';
});

// 移动端菜单切换
document.querySelector('.menu-toggle').addEventListener('click', () => {
    document.querySelector('.nav-links').classList.toggle('active');
});

// 点击导航链接后关闭移动端菜单
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.remove('active');
    });
});