// Central blog data keeps the content easy to manage and render dynamically.
const posts = [
    {
        id: "design-rhythm",
        title: "Designing a Blog That Feels Calm and Memorable",
        category: "Design",
        date: "April 1, 2026",
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80",
        excerpt: "Thoughtful spacing, strong typography, and warm color choices can make a blog feel inviting from the first glance.",
        content: [
            "A great blog design is not only about decoration. It should guide the reader gently from headline to headline, making every section feel easy to follow.",
            "For this layout, I focused on soft earthy colors, generous spacing, and a magazine-inspired serif heading style. The result feels polished without becoming difficult to use.",
            "Small interface details also matter. Rounded cards, consistent buttons, and clear visual grouping all help visitors stay focused on the writing itself."
        ],
        comments: [
            { name: "Aarav", text: "The typography and spacing make this post really pleasant to read." }
        ]
    },
    {
        id: "smart-web-tools",
        title: "How Modern Web Tools Improve Everyday Development",
        category: "Technology",
        date: "April 3, 2026",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
        excerpt: "Front-end development is moving fast, and the best tools are the ones that reduce friction while keeping the creative process enjoyable.",
        content: [
            "Today's developers benefit from better browser tools, smarter editors, and cleaner deployment workflows. That means less time fighting setup issues and more time building meaningful experiences.",
            "JavaScript adds the layer of interactivity that makes static pages feel alive. Features like search, comments, and filtered views are simple ideas, but they greatly improve usability.",
            "When strong structure, responsive CSS, and clear scripting work together, even a small assignment can feel like a complete product instead of just a demo."
        ],
        comments: [
            { name: "Mira", text: "I like the point about focusing on tools that remove friction instead of adding complexity." }
        ]
    },
    {
        id: "slow-travel-notes",
        title: "Why Slow Travel Creates Better Stories",
        category: "Travel",
        date: "April 5, 2026",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
        excerpt: "The most meaningful travel experiences often come from moving slower, noticing details, and letting curiosity shape the day.",
        content: [
            "It is easy to fill an itinerary with famous landmarks, but memorable travel often happens in the quieter moments between destinations.",
            "A relaxed morning in a local cafe, an unexpected conversation, or a long walk through an unfamiliar neighborhood can reveal more than a packed schedule ever will.",
            "That same idea applies to blogging too. The best stories come from attention, reflection, and giving yourself enough time to notice what others miss."
        ],
        comments: []
    }
];

const navList = document.getElementById("nav-list");
const postsContainer = document.getElementById("posts-container");
const searchInput = document.getElementById("search-input");
const resultsInfo = document.getElementById("results-info");

// Builds the sidebar navigation from the current post data.
function renderNavigation() {
    navList.innerHTML = posts
        .map((post) => `
            <li>
                <a href="#${post.id}">
                    <span class="nav-title">${post.title}</span>
                    <span class="nav-meta">${post.category} | ${post.date}</span>
                </a>
            </li>
        `)
        .join("");
}

// Creates the markup for all visible blog posts.
function renderPosts(filteredPosts = posts) {
    if (filteredPosts.length === 0) {
        postsContainer.innerHTML = `
            <div class="empty-state">
                <h3>No posts matched your search.</h3>
                <p>Try searching for terms like "design", "technology", or "travel".</p>
            </div>
        `;
        return;
    }

    postsContainer.innerHTML = filteredPosts
        .map((post, index) => {
            const originalIndex = posts.findIndex((item) => item.id === post.id);
            const commentsMarkup = post.comments.length
                ? post.comments
                      .map(
                          (comment) => `
                              <article class="comment">
                                  <p class="comment__author">${comment.name}</p>
                                  <p class="comment__message">${comment.text}</p>
                              </article>
                          `
                      )
                      .join("")
                : `<p class="empty-comments">Be the first to share a thought on this post.</p>`;

            return `
                <article class="post-card" id="${post.id}" style="animation-delay: ${index * 120}ms;">
                    <img class="post-card__image" src="${post.image}" alt="${post.title}">
                    <div class="post-card__body">
                        <div class="post-card__header">
                            <span class="tag">${post.category}</span>
                            <p class="post-card__date">Published on ${post.date}</p>
                        </div>
                        <h3>${post.title}</h3>
                        <p class="post-card__excerpt">${post.excerpt}</p>
                        <div class="post-card__content">
                            ${post.content.map((paragraph) => `<p>${paragraph}</p>`).join("")}
                        </div>

                        <div class="post-actions">
                            <button class="action-button" type="button" data-action="like" data-index="${originalIndex}">
                                Appreciate Post
                            </button>
                            <button class="action-button action-button--secondary" type="button" data-action="share" data-title="${post.title}">
                                Share Inspiration
                            </button>
                        </div>

                        <section class="comments-section">
                            <h4>Comments</h4>
                            <div class="comment-list">${commentsMarkup}</div>
                            <form class="comment-form" data-index="${originalIndex}">
                                <input type="text" name="name" placeholder="Your name" required>
                                <textarea name="message" placeholder="Write your comment here" required></textarea>
                                <button type="submit">Post Comment</button>
                                <p class="status-message" id="status-${originalIndex}" aria-live="polite"></p>
                            </form>
                        </section>
                    </div>
                </article>
            `;
        })
        .join("");
}

// Filters posts based on the search field value.
function handleSearch() {
    const query = searchInput.value.trim().toLowerCase();

    const filteredPosts = posts.filter((post) => {
        const searchableText = `
            ${post.title}
            ${post.category}
            ${post.date}
            ${post.excerpt}
            ${post.content.join(" ")}
        `.toLowerCase();

        return searchableText.includes(query);
    });

    renderPosts(filteredPosts);
    resultsInfo.textContent = query
        ? `Showing ${filteredPosts.length} result(s) for "${searchInput.value.trim()}".`
        : "Showing all blog posts.";
}

// Handles comment submission for the selected blog post.
function handleCommentSubmit(event) {
    const form = event.target.closest(".comment-form");
    if (!form) {
        return;
    }

    event.preventDefault();

    const index = Number(form.dataset.index);
    const name = form.elements.name.value.trim();
    const message = form.elements.message.value.trim();
    const status = document.getElementById(`status-${index}`);

    if (!name || !message) {
        status.textContent = "Please enter both your name and your comment.";
        return;
    }

    posts[index].comments.unshift({ name, text: message });
    form.reset();
    handleSearch();

    const refreshedStatus = document.getElementById(`status-${index}`);
    if (refreshedStatus) {
        refreshedStatus.textContent = "Your comment has been added successfully.";
    }
}

// Handles small extra actions that make the demo feel more complete.
function handleActionButton(event) {
    const button = event.target.closest("[data-action]");
    if (!button) {
        return;
    }

    if (button.dataset.action === "like") {
        button.textContent = "Appreciated";
        button.disabled = true;
        return;
    }

    if (button.dataset.action === "share") {
        const title = button.dataset.title;
        const shareMessage = `Sharing idea: ${title}`;

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(shareMessage)
                .then(() => {
                    button.textContent = "Copied to Clipboard";
                })
                .catch(() => {
                    button.textContent = "Share Ready";
                });
        } else {
            button.textContent = "Share Ready";
        }
    }
}

searchInput.addEventListener("input", handleSearch);
postsContainer.addEventListener("submit", handleCommentSubmit);
postsContainer.addEventListener("click", handleActionButton);

renderNavigation();
renderPosts();
