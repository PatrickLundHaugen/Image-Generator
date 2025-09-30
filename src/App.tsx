import './App.css'
import { NavigationBar } from "@/components/navigationBar.tsx";
import { ThemeProvider } from "@/components/theme-provider"
import {useEffect, useState} from "react";
import {Separator} from "@/components/ui/separator.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Skeleton} from "@/components/ui/skeleton.tsx";
import {FaUser} from "react-icons/fa";

interface UnsplashUser {
    username: string;
}

interface UnsplashUrls {
    raw: string;
    full: string;
}

interface UnsplashImage {
    id: string;
    alt_description: string;
    urls: UnsplashUrls;
    user: UnsplashUser;
}

function App() {

    const [img, setImg] = useState("");
    const [res, setRes] = useState<UnsplashImage[]>([]);
    const [res2, setRes2] = useState<UnsplashImage[]>([]);
    const accessKey = import.meta.env.VITE_API_KEY;

    const FetchRequest = async () => {
        const data = await fetch(
            `https://api.unsplash.com/search/photos?client_id=${accessKey}&page=1&query=${img}&per_page=1&orientation=landscape`
        );
        const dataJ = await data.json();
        const result = dataJ.results;
        console.log(result);
        setRes(result);
    };

    const Submit = () => {
        if (img === "") {
            return;
        }
        FetchRequest().then();
        PhotoGallery().then();
        setImg("");
    };

    const PhotoGallery = async () => {
        const data2 = await fetch(
            `https://api.unsplash.com/search/photos?client_id=${accessKey}&page=1&per_page=9&query=${img}&per_page=1&orientation=landscape`
        );
        const dataJ2 = await data2.json();
        const result2 = dataJ2.results;
        console.log(result2);
        setRes2(result2);
    };

    useEffect(() => {
            document.title = "Image Collection"
        }
    )

    return (
        <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">

            <NavigationBar/>

            <main className="px-5 md:px-0">

                <section className="py-20">
                    <div className="mx-auto max-w-5xl">
                        <div className="flex flex-col md:flex-row">
                            <div className="flex flex-col justify-center pb-20 md:pb-0">
                                <h1 className="text-5xl font-bold mb-5">Image Collection</h1>
                                <span className="max-w-96 text-left font-normal opacity-50">
                            Search after your preferred images by typing in keywords or sentences.
                            Try words like "House" or "Bouquet", or even sentences like "House by the beach"</span>
                                <Separator className="my-5"/>
                                <div className="flex items-center w-full space-x-2">
                                    <Input type="text" placeholder="Search anything" value={img}
                                           onChange={(e) => setImg(e.target.value)}></Input>
                                    <Button type="submit" onClick={Submit}>Search</Button>
                                </div>
                            </div>
                            <div className="relative h-[31rem] w-full p-10 text-right">
                                <div className="relative h-full w-full">
                                    <div className="absolute h-full w-full bg-gradient-to-r from-background z-50"/>
                                    <Skeleton className="absolute h-full w-full"/>
                                    {res.map((val) => {
                                        return (
                                            <img
                                                key={val.id}
                                                className="h-full w-full rounded-md"
                                                src={val.urls.raw}
                                                alt="val.alt_description"/>
                                        )
                                    })}
                                </div>
                                {res.map((val) => {
                                    return (
                                        <Button className="opacity-25" variant="link"
                                                onClick={() => window.open(`https://unsplash.com/@${val.user.username}`)}><FaUser
                                            className="size-3 mr-1"/>{val.user.username}</Button>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="md:py-20">
                    <div className="flex flex-col justify-center h-auto mx-auto max-w-5xl">
                        <div className="size-full bg-gradient-to-br from-zinc-950 from-25% via-zinc-700 via-50% to-zinc-950 to-75% blur-sm"/>
                        <div>
                            <div className="flex w-2/5 space-x-2">
                                <Input type="text" placeholder="Search anything" value={img}
                                       onChange={(e) => setImg(e.target.value)}></Input>
                                <Button type="submit" onClick={Submit}>Search</Button>
                            </div>
                            <Separator className="my-5"/>
                            <div>
                                <div className="relative grid md:grid-cols-3 gap-4 text-right min-h-96">
                                    {res2.map((val) => {
                                        return (
                                            <>
                                                <div>
                                                    <img
                                                        key={val.id}
                                                        className="rounded-md w-full"
                                                        src={val.urls.full}
                                                        alt="val.alt_description"
                                                    />
                                                    <Button className="opacity-25" variant="link"
                                                            onClick={() => window.open(`https://unsplash.com/@${val.user.username}`)}><FaUser
                                                        className="size-3 mr-1"/>{val.user.username}</Button>
                                                </div>

                                            </>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>


                </section>
            </main>

            <footer className="md:py-10 px-5 md:px-0">
                <div className="mx-auto max-w-5xl">
                    <Separator className="my-5"/>
                    <div className="flex justify-between items-center w-full space-x-2 opacity-50 text-sm">
                        <p>Patrick Lund Haugen</p>
                        <p>Images from <Button variant="link" className="p-0">Unsplash</Button></p>
                    </div>
                </div>
            </footer>

        </ThemeProvider>
    )
}

export default App