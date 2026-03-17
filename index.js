const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

window.onload = renderPosts()

function renderPosts() {
    for(i=0; i<posts.length; i++) {
        let postContent = ""
        const newPost = document.createElement('section')
        newPost.setAttribute('class', 'post')
        postContent += `
        <div class="post-header">
            <img src="${posts[i].avatar}" class="avatar">
            <p class="bold-text">${posts[i].name}</p>
            <p>${posts[i].location}</p>
        </div>
        <div class="img-container">
            <img src="${posts[i].post}" class="post">
        </div>
        <div class="btn-container">
            <img src="images/icon-heart.png" class="icon like">
            <img src="images/icon-comment.png" class="icon comment">
            <img src="images/icon-dm.png" class="icon dm">
        </div>
        <div class="text-container">
            <p class="bold-text">${posts[i].likes} likes</p>
            <p><span class="bold-text">${posts[i].username}</span> ${posts[i].comment}</p>
        </div>
        <div class="post-spacer"></div>`
        newPost.innerHTML = postContent
        document.getElementById("post-container").append(newPost)
    }
}

function likePost() {

}