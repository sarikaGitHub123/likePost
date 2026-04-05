import { useState } from "react";

  const emojis = ["👍", "❤️", "😂", "😮"];

export default function App() {

  const [inputValue, setInputValue] = useState("");
  const [postContent, setPostContent] = useState([
    { id: 1, name: "post1", emoji: "Like", showEmoji: false },
  ]);

  const onHadleChange = (e) => {
    setInputValue(e.target.value);
  };

  const onPost = () => {
    if (!inputValue) return;
    const postId = Math.random();
    let post = {
      id: postId,
      name: inputValue,
      showEmoji: false,
      emoji: "Like",
    };
    let postData = [post, ...postContent];
    setPostContent(postData);
    setInputValue("");
  };

  const onDelete = (id) => {
    const Content = postContent.filter((item) => item.id !== id);
    setPostContent(Content);
  };

  const onEmClick = (val, id) => {
    let arr = [...postContent];
    const index = arr.findIndex((item) => item.id == id);
    arr[index].emoji = val;
    arr[index].showEmoji = false;
    setPostContent(arr);
  };
  const onLikeClick = (id) => {
    let arr = [...postContent];
    const index = arr.findIndex((item) => item.id == id);
    arr[index].showEmoji = !arr[index].showEmoji;
    setPostContent(arr);
  };

  return (
    <div style={{paddingInline:30}}>
      <h2>Like Post</h2>
      <div>
      <div style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
        <input style={{width:'60%',height:50}} value={inputValue} placeholder="Add Post..." onChange={onHadleChange} />
        <button style={{height:50,width:100,marginLeft:10}} onClick={onPost}>Post</button>
      </div>
      <div>
        {postContent?.map((item) => (
          <div
            key={item.id}
            style={{
              width: "90%",
              alignSelf: "center",
              borderWidth: 2,
              borderColor: "black",
              padding: 15,
              margin: 10,
              borderStyle: "solid",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <h3>{item.name}</h3>
              <button style={{width:100,height:50}} onClick={() => onDelete(item.id)}>Delete</button>
            </div>
            <div style={{ display: "flex" }}>
              <p style={{fontSize:18,fontWeight:'600'}} onClick={() => onLikeClick(item.id)}>{item.emoji}</p>
              {item.showEmoji && (
                <div
                  style={{
                    display: "flex",
                    gap: "6px",
                    marginLeft: 10,
                    marginTop: 30,
                    borderWidth:2,
                    borderColor:'blue',
                    borderStyle: 'solid',
                    paddingInline:20,
                  }}
                >
                  {emojis?.map((emj) => (
                    <p key={emj} style={{cursor:'pointer'}} onClick={() => onEmClick(emj, item.id)}>
                      {emj}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}
