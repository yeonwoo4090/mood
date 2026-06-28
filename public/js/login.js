function userLogin() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (!username || !password) {
    alert("아이디와 비밀번호를 입력해주세요");
    return;
  }

  fetch("/api/user-login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, password })
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message);

      if (data.success) {
        localStorage.setItem("user", JSON.stringify(data.user));
        location.href = "/index.html";
      }
    })
    .catch(error => {
      console.log(error);
      alert("로그인 요청 실패");
    });
}