import { useState } from "react";
import { eyeMap, mouthMap } from "../assets/avatar/avatar-map";
import Icons from "../assets/icons";
import { Avatar } from "../assets/avatar";
import { getRandomHexColor, getRandomInt } from "../utils";

const eyeKeys = Object.keys(eyeMap);
const mouthKeys = Object.keys(mouthMap);

export const AvatarSelector = () => {
  const [eyeIndex, setEyeIndex] = useState(() =>
    getRandomInt(0, eyeKeys.length - 1),
  );
  const [mouthIndex, setMouthIndex] = useState(() =>
    getRandomInt(0, mouthKeys.length - 1),
  );
  const [color, setColor] = useState(getRandomHexColor);

  const cycleAvatarPart = (part: "eye" | "mouth", direction: 1 | -1) => {
    if (part === "eye") {
      const newIndex = (eyeIndex + direction + eyeKeys.length) % eyeKeys.length;
      setEyeIndex(newIndex);
    } else {
      const newIndex =
        (mouthIndex + direction + mouthKeys.length) % mouthKeys.length;
      setMouthIndex(newIndex);
    }
  };

  const randomize = () => {
    setEyeIndex(getRandomInt(0, eyeKeys.length - 1));
    setMouthIndex(getRandomInt(0, mouthKeys.length - 1));
    setColor(getRandomHexColor());
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center relative">
        <button onClick={randomize} className="absolute right-2 top-2">
          <Icons.Dice className="size-7" />
        </button>

        <div className="flex">
          <div className="flex flex-col items-center justify-center gap-4 mt-10 mr-7">
            <button onClick={() => cycleAvatarPart("eye", -1)}>
              <Icons.ChevronLeft className="size-7" />
            </button>
            <button onClick={() => cycleAvatarPart("mouth", -1)}>
              <Icons.ChevronLeft className="size-7" />
            </button>
          </div>

          <Avatar
            color={color}
            EyeComponent={eyeMap[eyeKeys[eyeIndex]]}
            MouthComponent={mouthMap[mouthKeys[mouthIndex]]}
          />

          <div className="flex flex-col items-center justify-center gap-4 mt-10 ml-7">
            <button onClick={() => cycleAvatarPart("eye", 1)}>
              <Icons.ChevronRight className="size-7" />
            </button>
            <button onClick={() => cycleAvatarPart("mouth", 1)}>
              <Icons.ChevronRight className="size-7" />
            </button>
          </div>
        </div>

        <input
          type="color"
          className="mt-6"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
      </div>
    </>
  );
};
