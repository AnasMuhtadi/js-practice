async function getUserPosts(userId) {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!response.ok) {
      console.log("خطأ من السيرفر:", response.status);
      return;
    }

    const data = await response.json();
    const titles = data.filter(p => p.userId === userId).map(p => p.title);
    console.log(`عدد العناوين = ${titles.length}`);
    console.log(titles);
  } catch (e) {
    console.log("مشكلة بالاتصال:", e.message);
  }
}

getUserPosts(2);
