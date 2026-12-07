import React from "react";

function Universe() {
  const partners = [
    {
      img: "media/images/smallcaseLogo.png",
      desc: "Thematic investment platform",
    },
    {
      img: "media/images/streakLogo.png",
      desc: "Algo & strategy platform",
    },
    {
      img: "media/images/sensibullLogo.svg",
      desc: "Options trading platform",
    },
    {
      img: "media/images/zerodhaFundhouse.png",
      desc: "Asset management",
    },
    {
      img: "media/images/goldenpiLogo.png",
      desc: "Bonds trading platform",
    },
    {
      img: "media/images/dittoLogo.png",
      desc: "Insurance platform",
    },
  ];

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "70px auto",
        textAlign: "center",
        padding: "0 20px",
      }}
    >
      <h1
        style={{
          fontSize: "42px",
          fontWeight: "500",
          marginBottom: "25px",
        }}
      >
        The Zerodha Universe
      </h1>

      <p
        style={{
          fontSize: "16px",
          color: "#666",
          marginBottom: "65px",
        }}
      >
        Extend your trading and investment experience even further with our
        partner platforms
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          rowGap: "75px",
          columnGap: "40px",
        }}
      >
        {partners.map((partner, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                height: "70px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={partner.img}
                alt="partner"
                style={{
                  maxWidth: "210px",
                  maxHeight: "65px",
                  objectFit: "contain",
                }}
              />
            </div>

            <p
              style={{
                marginTop: "20px",
                color: "#777",
                fontSize: "15px",
              }}
            >
              {partner.desc}
            </p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "65px" }}>
        <a
          href="#"
          style={{
            display: "inline-block",
            backgroundColor: "#387ed1",
            color: "white",
            padding: "12px 32px",
            fontSize: "16px",
            borderRadius: "4px",
            textDecoration: "none",
          }}
        >
          Sign up now
        </a>
      </div>
    </div>
  );
}

export default Universe;