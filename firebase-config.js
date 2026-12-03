// ==========================================
// 1. Firebase 프로젝트 설정 정보
// Firebase 콘솔에서 발급받은 본인의 설정값을 큰따옴표("") 안에 붙여넣으세요.
// ==========================================
const firebaseConfig = {
  apiKey: "AIzaSyBoO3gxKC3v7T-l5_A8Sap4liV41hr7PmQ",
  authDomain: "hpch-58e4b.firebaseapp.com",
  databaseURL: "https://hpch-58e4b-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "hpch-58e4b",
  storageBucket: "hpch-58e4b.firebasestorage.app",
  messagingSenderId: "1092168591901",
  appId: "1:1092168591901:web:b416041eeacc58d132b4f4"
};

// ==========================================
// 2. Firebase 초기화 및 데이터베이스 연결
// ==========================================
// 위에서 입력한 설정값을 바탕으로 Firebase 앱을 시작합니다.
firebase.initializeApp(firebaseConfig);

// 다른 HTML 파일에서도 'db'라는 이름으로 실시간 데이터베이스를 쉽게 쓸 수 있도록 변수에 담아둡니다.
const db = firebase.database();