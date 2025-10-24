"use client"
import { useState } from "react"
import { fetchImage } from "./fetch-image"
import styles from './page.module.css'
type CatProps = {
    url: string
}

export function CatImage({ url }: CatProps) {
    const [imageUrl, setImageUrl] = useState(url)

    const refreshImage = async () => {
        setImageUrl('')
        const image = await fetchImage()
        setImageUrl(image.url)
    }



    return (
        <div className={styles.page}>
            <button onClick={refreshImage} className={styles.button}>one more cat!!!</button>
            <div className={styles.frame}>
            {imageUrl&&<img src={imageUrl} alt="" className={styles.img}/>}
            </div>
        </div>
    )
}