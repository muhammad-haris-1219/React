import React from "react";
import { useLoaderData } from "react-router-dom";

export default function Github() {
    let data = useLoaderData()
    // let [data, setData] = React.useState([]);
    // React.useEffect(() => {
    //     let response = async () => {
    //         await fetch('https://api.github.com/users/muhammad-haris-1219').then((data) => data.json())
    //             .then(data => setData(data))
    //     };
    //     response();
    // }, []);

    return (
        <>
            <figure className="text-center m-4 bg-gray-600 text-white p-4 text-3xl">
                <img src={data.avatar_url} alt="Git profile picture" width={300} className="mx-auto mb-4" />
                <figcaption>
                    <h2 className="text-2xl font-bold mb-2">{data.name}</h2>
                    <p>Github followers: {data.followers}</p>
                </figcaption>
            </figure>
        </>
    );
};

export let GithubLoader = async () => {
    let responData = await fetch('https://api.github.com/users/muhammad-haris-1219')
    return responData.json();
};
