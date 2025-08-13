"use client";
import React, { useRef, useState } from "react";
import classes from "./imagePicker.module.css";
import Image from "next/image";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
const MealsPicker = ({ label, name }: { label: string; name: string }) => {
  const [pickedImage, setPickedImage] = useState<
    File | null | ArrayBuffer | string | StaticImport
  >(null);
  const imageRef = useRef<HTMLInputElement>(null);

  const handlePickerClick = () => {
    imageRef?.current?.click();
  };
  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    console.log(file);

    if (!file) {
      setPickedImage(null);
      return;
    }
    const fileReader = new FileReader();
    fileReader.onload = () => {
      setPickedImage(fileReader?.result);
    };
    fileReader.readAsDataURL(file);
  }
  console.log(pickedImage);
  return (
    <div className={classes.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={classes.controls}>
        <div className={classes.preview}>
          {!pickedImage && <p>No Image Picked yet</p>}
          {pickedImage && (
            <Image
              src={pickedImage as string}
              alt="the image selected by the user"
              fill
            />
          )}
        </div>
        <input
          className={classes.input}
          type="file"
          id="image"
          accept="image/png, image/jpeg, image/jpg"
          name={name}
          ref={imageRef}
          onChange={handleImageChange}
        />
        <button
          className={classes.button}
          onClick={handlePickerClick}
          type="button"
        >
          Pick an Image
        </button>
      </div>
    </div>
  );
};

export default MealsPicker;
