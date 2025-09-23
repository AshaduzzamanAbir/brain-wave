import React from "react";
import { notificationImages } from "../constants";
import { notification1 } from "../assets";

const Notification = ({ className, title }) => {
  return (
    <div
      className={`${
        className || ""
      } flex items-center px-4 py-4 pr-12 bg-n-9/40 backdrop-blur border border-n-1/10 rounded-xl gap-5`}
    >
      <img
        src={notification1}
        alt={notification1}
        className="rounded-xl"
        width={62}
        height={62}
      />
      <div className="flex-1">
        <h6 className="mb-1 font-semibold text-base">{title}</h6>
        <div className="flex justify-between items-center">
          <ul className="flex -m-0.5">
            {notificationImages.map((image, index) => (
              <li
                key={index}
                className="flex w-6 h-6 border-2 border-n-12 rounded-full overflow-hidden -m-0.5"
              >
                <img
                  className="w-full"
                  src={image}
                  alt={image}
                  width={20}
                  height={20}
                />
              </li>
            ))}
          </ul>
          <div className="body-2 text-n-13">1m ago</div>
        </div>
      </div>
    </div>
  );
};

export default Notification;
