const blogs = [
  {
    title: "Travel the world!",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },
  {
    title: "Art",
    // ONLY HUMAN EYE IMAGE
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba"
  },
  {
    title: "Food is art",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
  }
];

const container = document.getElementById("blogContainer");
container.innerHTML = "";

blogs.forEach(blog => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${blog.image}" alt="image">
    <h3>${blog.title}</h3>
    <div class="buttons">
      <button class="delete">Delete</button>
      <button class="update">Update</button>
    </div>
  `;

  container.appendChild(card);
});
