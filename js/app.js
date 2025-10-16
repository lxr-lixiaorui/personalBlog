/**
 * 主应用逻辑
 */

// 模拟数据 - 实际应用中可以从API获取
const articlesData = [
    {
        id: 1,
        title: '如何提高编程效率',
        date: '2023-06-15',
        cover: 'https://via.placeholder.com/800x450',
        excerpt: '分享一些提高日常编程效率的小技巧和工具推荐...',
        content: `
            <p>在当今快节奏的开发环境中，提高编程效率至关重要。以下是一些实用技巧：</p>
            <h3>1. 掌握快捷键</h3>
            <p>学习并熟练使用IDE的快捷键可以大大提高编码速度。花时间记忆最常用的操作快捷方式，长期来看会节省大量时间。</p>
            <h3>2. 使用代码片段</h3>
            <p>为常用的代码模式创建代码片段，避免重复输入相同的代码结构。大多数现代编辑器都支持自定义代码片段功能。</p>
            <h3>3. 自动化重复任务</h3>
            <p>识别开发流程中的重复任务，并尝试通过脚本或工具自动化它们。构建、测试、部署等过程都可以自动化。</p>
            <h3>4. 持续学习</h3>
            <p>关注行业动态，学习新工具和技术，不断更新自己的技能库，以便能够使用最高效的方法解决问题。</p>
        `
    },
    {
        id: 2,
        title: '旅行摄影技巧分享',
        date: '2023-05-28',
        cover: 'https://via.placeholder.com/800x450',
        excerpt: '如何在旅行中拍出令人惊艳的照片，设备选择与构图技巧...',
        content: `
            <p>旅行摄影是记录美好回忆的绝佳方式，以下是一些提升旅行照片质量的技巧：</p>
            <h3>1. 黄金时段拍摄</h3>
            <p>早晨和傍晚的光线最为柔和，称为"黄金时段"。这时拍摄的照片色彩更加丰富，阴影更加柔和。</p>
            <h3>2. 注重构图</h3>
            <p>学习基本的构图规则，如三分法则、引导线和框架等，能够显著提升照片的视觉吸引力。</p>
            <h3>3. 捕捉当地文化</h3>
            <p>不要只拍摄风景，尝试捕捉当地人的生活和文化特色，这些照片往往能讲述更丰富的故事。</p>
            <h3>4. 轻装出行</h3>
            <p>选择适合的摄影设备很重要，但不必携带过多装备。一台好的相机和一两个多用途镜头通常就足够了。</p>
        `
    },
    {
        id: 3,
        title: '健康生活方式的重要性',
        date: '2023-04-10',
        cover: 'https://via.placeholder.com/800x450',
        excerpt: '在忙碌的现代生活中保持健康的方法和习惯...',
        content: `
            <p>在当今快节奏的生活中，保持健康的生活方式变得尤为重要：</p>
            <h3>1. 均衡饮食</h3>
            <p>确保摄入足够的蛋白质、碳水化合物、健康脂肪、维生素和矿物质。尽量减少加工食品的摄入。</p>
            <h3>2. 规律运动</h3>
            <p>每周至少进行150分钟的中等强度有氧运动，并加入力量训练。即使是每天30分钟的步行也能带来显著益处。</p>
            <h3>3. 充足睡眠</h3>
            <p>大多数成年人需要7-9小时的睡眠。保持规律的睡眠时间，创造有利于睡眠的环境。</p>
            <h3>4. 心理健康</h3>
            <p>通过冥想、深呼吸或其他放松技巧来管理压力。不要忽视心理健康的重要性。</p>
        `
    }
];

const galleryData = [
    {
        id: 1,
        title: '城市风光',
        image: 'https://via.placeholder.com/800x600',
        description: '现代都市的建筑与生活'
    },
    {
        id: 2,
        title: '自然风景',
        image: 'https://via.placeholder.com/800x600',
        description: '壮丽的山川与河流'
    },
    {
        id: 3,
        title: '人物肖像',
        image: 'https://via.placeholder.com/800x600',
        description: '捕捉真实的情感瞬间'
    },
    {
        id: 4,
        title: '美食摄影',
        image: 'https://via.placeholder.com/800x600',
        description: '诱人的美食展示'
    },
    {
        id: 5,
        title: '旅行记忆',
        image: 'https://via.placeholder.com/800x600',
        description: '环游世界的精彩片段'
    },
    {
        id: 6,
        title: '创意构图',
        image: 'https://via.placeholder.com/800x600',
        description: '独特视角的艺术表达'
    }
];

// 加载文章列表
function loadArticles() {
    const articlesList = document.querySelector('.articles-list');
    if (!articlesList) return;
    
    articlesList.innerHTML = '';
    
    articlesData.forEach(article => {
        const articleElement = document.createElement('div');
        articleElement.className = 'article-list-item';
        articleElement.innerHTML = `
            <img src="${article.cover}" alt="${article.title}" class="article-list-image">
            <div class="article-list-content">
                <h3>${article.title}</h3>
                <p class="article-date">${article.date}</p>
                <p>${article.excerpt}</p>
                <a href="#/articles/${article.id}" class="read-more">阅读更多</a>
            </div>
        `;
        articlesList.appendChild(articleElement);
    });
}

// 加载文章详情
function loadArticleDetail(id) {
    // 检查是否已存在文章详情页，如果不存在则创建
    let articleDetailPage = document.getElementById('article-detail-page');
    
    if (!articleDetailPage) {
        articleDetailPage = document.createElement('div');
        articleDetailPage.id = 'article-detail-page';
        articleDetailPage.className = 'page';
        document.getElementById('main-content').appendChild(articleDetailPage);
    }
    
    // 查找对应ID的文章
    const article = articlesData.find(article => article.id === parseInt(id));
    
    if (article) {
        articleDetailPage.innerHTML = `
            <div class="container">
                <div class="article-detail">
                    <h1>${article.title}</h1>
                    <p class="article-date">${article.date}</p>
                    <div class="article-cover">
                        <img src="${article.cover}" alt="${article.title}">
                    </div>
                    <div class="article-content">
                        ${article.content}
                    </div>
                    <div class="article-navigation">
                        <a href="#/articles" class="btn">返回文章列表</a>
                    </div>
                </div>
            </div>
        `;
    } else {
        articleDetailPage.innerHTML = `
            <div class="container">
                <div class="error-message">
                    <h2>文章未找到</h2>
                    <p>抱歉，您请求的文章不存在。</p>
                    <a href="#/articles" class="btn">返回文章列表</a>
                </div>
            </div>
        `;
    }
}

// 加载照片集
function loadGallery() {
    const galleryGrid = document.querySelector('.gallery-grid');
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = '';
    
    galleryData.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="gallery-image">
            <div class="gallery-caption">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </div>
        `;
        galleryGrid.appendChild(galleryItem);
        
        // 添加点击事件，可以实现图片预览功能
        galleryItem.addEventListener('click', () => {
            openImagePreview(item);
        });
    });
}

// 图片预览功能
function openImagePreview(item) {
    // 创建预览模态框
    const modal = document.createElement('div');
    modal.className = 'image-preview-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <img src="${item.image}" alt="${item.title}">
            <div class="modal-caption">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    // 添加关闭功能
    modal.querySelector('.close-modal').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    // 点击模态框外部也可关闭
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// 处理文章上传
document.addEventListener('DOMContentLoaded', () => {
    const articleForm = document.getElementById('article-form');
    if (articleForm) {
        articleForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // 获取表单数据
            const title = document.getElementById('title').value;
            const content = document.getElementById('content').value;
            const tags = document.getElementById('tags').value;
            const coverInput = document.getElementById('cover');
            
            // 在实际应用中，这里会将数据发送到服务器
            // 这里仅做模拟
            alert(`文章《${title}》提交成功！\n在实际应用中，这将保存到数据库。`);
            
            // 重置表单
            articleForm.reset();
        });
    }
});

// 为图片添加懒加载功能
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    // 添加额外的CSS样式
    const style = document.createElement('style');
    style.textContent = `
        /* 图片预览模态框样式 */
        .image-preview-modal {
            display: flex;
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            align-items: center;
            justify-content: center;
        }
        
        .modal-content {
            max-width: 90%;
            max-height: 90%;
            position: relative;
        }
        
        .modal-content img {
            max-width: 100%;
            max-height: 80vh;
            display: block;
            margin: 0 auto;
        }
        
        .close-modal {
            position: absolute;
            top: -30px;
            right: 0;
            color: white;
            font-size: 30px;
            cursor: pointer;
        }
        
        .modal-caption {
            color: white;
            padding: 10px 0;
            text-align: center;
        }
        
        /* 文章详情页样式 */
        .article-detail {
            background-color: var(--white);
            border-radius: 8px;
            padding: 30px;
            box-shadow: var(--shadow);
        }
        
        .article-cover {
            margin: 20px 0;
        }
        
        .article-cover img {
            width: 100%;
            border-radius: 8px;
        }
        
        .article-content {
            line-height: 1.8;
        }
        
        .article-content h3 {
            margin-top: 25px;
        }
        
        .article-navigation {
            margin-top: 30px;
            text-align: center;
        }
        
        /* 错误信息样式 */
        .error-message {
            text-align: center;
            padding: 50px 0;
        }
    `;
    document.head.appendChild(style);
    
    // 设置懒加载
    setupLazyLoading();
});