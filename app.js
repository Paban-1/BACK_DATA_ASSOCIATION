const express = require('express')
const app = express()

const userModel = require("./models/user")
const postModel = require("./models/posts")

app.get('/', (req, res) => {
    res.send("yopoo")
})

app.get('/create', async (req, res) => {
    let user = await userModel.create({
        username: "Paban",
        age: 25,
        email: "paban@example.com"
    })
    res.send(user)
})

app.get('/post/create', async (req, res) => {
    console.log("Wroking");

    const post = await postModel.create({
        postDate: "This is a post First",
        user: "69a66669397152fe2eddd851",
    })

    let user = await userModel.findOne({
        _id: "69a66669397152fe2eddd851",
    });
    user.posts.push(post.id)
    await user.save()

    res.send({ post, user })
})

app.listen(3000, () => {
    console.log("THE SERVER IS RUNING ON PORT : 3000");

})