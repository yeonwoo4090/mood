function signup() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;

  if (!username || !password || !name || !phone || !address) {
    alert("모든 내용을 입력해주세요");
    return;
  }

  fetch("/api/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, password, name, phone, address })
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message);

      if (data.success) {
        location.href = "/user-login.html";
      }
    })
    .catch(error => {
      console.log(error);
      alert("회원가입 요청 실패");
    });
}