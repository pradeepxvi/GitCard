import { useEffect, useState } from "react";
import GithubCard from "./components/GithubCard";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const URL = "https://api.github.com/users/";
const API = axios.create({ baseURL: URL });

function App() {
    const [user, setUser] = useState("");

    const fetchData = async () => {
        const res = await API.get(user);
        console.log("response = ", res);
        return res.data;
    };

    const { data, isLoading } = useQuery({
        queryFn: fetchData,
        queryKey: ["user", user],
        enabled: !!user.trim(),
        staleTime: 200,
    });

    console.log("data = ", data);

    return (
        <div className="flex flex-col items-center gap-4 p-4">
            <input
                type="text"
                name="username"
                id="username"
                placeholder="Enter GitHub username"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                className="bg-black text-white py-3 px-4 text-center w-full max-w-md rounded-lg"
            />

            {!data && <h1>loading..</h1>}
            {isLoading && <h1>loading..</h1>}

            {data && (
                <GithubCard
                    profileUrl={data.avatar_url}
                    name={data.name}
                    username={data.login}
                    blog={data.blog}
                    bio={data.bio}
                    followers={data.followers}
                    following={data.following}
                />
            )}
        </div>
    );
}

export default App;
