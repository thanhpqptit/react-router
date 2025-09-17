import axios from "axios";
import {useEffect, useState} from "react";
import "./App.css";

function App() {
  const [user, setUser] = useState({
    picture: {
      medium: "",
    },
    name: {
      first: "",
    },
  });

  const [first, setfirst] = useState(true);

  const getData = async () => {
    const data = await axios.get("https://randomuser.me/api/");
    console.log(data);
    setUser(data.data.results[0]);
  };

  useEffect(() => {
    // thân hàm
    getData();
  }, [first]);

  // a: Hàm
  // b: mảng, undefined
  // b: undefined => a sẽ chạy vô hạn nếu trong a có thao tác setState
  // b: [] => a sẽ chạy duy nhất 1 lần
  // b: [c,d,e] => a sẽ chạy khi 1 trong các phần tử trong mảng thay đổi

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div>
        <img width={100} height={100} src={user.picture.medium} />
      </div>
      <div>Họ tên:{user.name.first}</div>
      <div>
        <button
          onClick={() => {
            // getData();
            setfirst(!first);
          }}
        >
          New
        </button>
      </div>
    </div>
  );
}

export default App;
