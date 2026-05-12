import React, { useState } from "react";
import axios from "axios";

function ChatBot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const API_URL =
    "https://georgefungo.alwaysdata.net/api/get_product_details";

  const img_url =
    "https://georgefungo.alwaysdata.net/static/images/";

  // 🧠 CLEAN INPUT
  const cleanInput = (text) => {
    return text
      .toLowerCase()
      .replace(
        /do you have|price of|cost of|cost for|show me|i want|please|can i get|find|search/g,
        ""
      )
      .trim();
  };

  // 🔍 SMART SEARCH (multi-keyword)
  const searchProducts = async (query) => {
    try {
      const response = await axios.get(API_URL);
      const products = response.data;

      const cleanedQuery = cleanInput(query);

      const words = cleanedQuery.split(" ").filter(Boolean);

      const results = products.filter((product) => {
        const name = product.product_name.toLowerCase();
        const desc = product.product_description.toLowerCase();

        return words.some(
          (word) =>
            name.includes(word) || desc.includes(word)
        );
      });

      return results;
    } catch (error) {
      return [];
    }
  };

  // 🤖 BOT RESPONSE
  const getBotReply = async (message) => {
    const text = message.toLowerCase();

    // 🔎 SEARCH PRODUCTS FIRST
    const foundProducts = await searchProducts(text);

    if (foundProducts.length > 0) {
      return foundProducts;
    }

    // 💬 HUMAN RESPONSES
    if (text.includes("hello") || text.includes("hi")) {
      return "Hello 👋 Welcome to our store!";
    }

    if (text.includes("price") || text.includes("cost")) {
      return "Please type the product name so I can check the price 😊";
    }

    if (text.includes("delivery")) {
      return "We deliver within 24 hours in Nairobi.";
    }

    if (text.includes("payment")) {
      return "We accept M-Pesa, Visa, and Cash on Delivery.";
    }

    if (text.includes("location")) {
      return "We are located in Nairobi, Kenya.";
    }

    if (text.includes("thank")) {
      return "You're welcome 😊";
    }

    return "Sorry, I couldn't find that product. Try typing keywords like 'abstract', 'romance', or 'starry'.";
  };

  // 🚀 SEND MESSAGE
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = {
      text: input,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading("Typing...");

    const reply = await getBotReply(input);

    let botMessage;

    if (Array.isArray(reply)) {
      botMessage = {
        text:
          reply.length > 0
            ? reply
            : "No matching products found.",
        sender:
          reply.length > 0
            ? "bot-products"
            : "bot",
      };
    } else {
      botMessage = {
        text: reply,
        sender: "bot",
      };
    }

    setLoading("");
    setMessages((prev) => [...prev, botMessage]);
  };

  return (
    <>
      {/* 🔘 FLOATING BUTTON */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            background: "#C3579D",
            color: "white",
            border: "none",
            fontSize: "22px",
            cursor: "pointer",
            zIndex: 1000,
          }}
        >
          💬
        </button>
      )}

      {/* 💬 CHAT WINDOW */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "320px",
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "10px",
            zIndex: 1000,
            boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
          }}
        >
          {/* HEADER */}
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h6 className="m-0">Chat Assistant</h6>

            <button
              onClick={() => setIsOpen(false)}
              style={{
                border: "none",
                background: "transparent",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              ✖
            </button>
          </div>

          {/* CHAT BODY */}
          <div
            style={{
              height: "300px",
              overflowY: "auto",
              border: "1px solid #eee",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            {messages.map((msg, index) => (
              <div key={index} style={{ marginBottom: "10px" }}>

                {/* USER */}
                {msg.sender === "user" && (
                  <div style={{ textAlign: "right" }}>
                    <span
                      style={{
                        background: "#C3579D",
                        color: "white",
                        padding: "6px 10px",
                        borderRadius: "6px",
                        display: "inline-block",
                      }}
                    >
                      {msg.text}
                    </span>
                  </div>
                )}

                {/* BOT TEXT */}
                {msg.sender === "bot" && (
                  <div style={{ textAlign: "left" }}>
                    <span
                      style={{
                        background: "#f1f1f1",
                        padding: "6px 10px",
                        borderRadius: "6px",
                        display: "inline-block",
                      }}
                    >
                      {msg.text}
                    </span>
                  </div>
                )}

                {/* 🛍 PRODUCTS */}
                {msg.sender === "bot-products" && (
                  <div>
                    {msg.text.map((product) => (
                      <div
                        key={product.product_id}
                        style={{
                          border: "1px solid #ddd",
                          borderRadius: "8px",
                          padding: "6px",
                          marginBottom: "6px",
                        }}
                      >
                        <img
                          src={img_url + product.product_photo}
                          alt={product.product_name}
                          style={{
                            width: "100%",
                            height: "120px",
                            objectFit: "cover",
                            borderRadius: "6px",
                          }}
                        />

                        <strong>
                          {product.product_name}
                        </strong>
                        <br />
                        <span className="text-success">
                          Ksh {product.product_cost}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <p style={{ fontSize: "12px", color: "gray" }}>
              {loading}
            </p>
          </div>

          {/* INPUT */}
          <div className="d-flex">
            <input
              type="text"
              value={input}
              placeholder="Search product..."
              onChange={(e) =>
                setInput(e.target.value)
              }
              style={{
                flex: 1,
                padding: "6px",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />

            <button
              onClick={sendMessage}
              style={{
                marginLeft: "5px",
                padding: "6px 10px",
                borderRadius: "6px",
                border: "none",
                background: "#C3579D",
                color: "white",
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatBot;