"use client";

import React from "react";
import styled from "styled-components";

const Card = ({ svgContent, title, subtitle, price }) => {
  return (
    <StyledWrapper>
      <div className="card">
        {/* Dynamic SVG passed as prop */}
        <div className="svgWrapper" dangerouslySetInnerHTML={{ __html: svgContent }} />

        {/* Text box */}
        <div className="textBox">
          <p className="text head">{title}</p>
          <span>{subtitle}</span>
          <p className="text price">{price}</p>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .card {
    width: 350px;
    height: 300px;
    background: #afacacff;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: white;
    position: relative;
    overflow: hidden;
    transition: 0.2s ease-in-out;
    cursor: pointer;
  }

  .svgWrapper {
    position: absolute;
    width: 100%;
    height: 30%;
    top: 0;
    left: 0;
    z-index: 1;
    transition: 0.2s ease-in-out;
  }

  .textBox {
    opacity: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 15px;
    transition: 0.2s ease-in-out;
    z-index: 2;
    position: relative;
  }

  .textBox > .text {
    font-weight: bold;
  }

  .textBox > .head {
    font-size: 20px;
  }

  .textBox > .price {
    font-size: 17px;
  }

  .textBox > span {
    font-size: 12px;
    color: lightgrey;
  }

  .card:hover > .textBox {
    opacity: 1;
  }

  .card:hover > .svgWrapper {
    height: 65%;
    filter: blur(7px);
    animation: anim 3s infinite;
  }

  @keyframes anim {
    0% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-20px);
    }
    100% {
      transform: translateY(0);
    }
  }

  .card:hover {
    transform: scale(1.04) rotate(-1deg);
  }
`;

export default Card;
