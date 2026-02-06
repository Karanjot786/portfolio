import { NextResponse } from "next/server";

const client_id = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;
const refresh_token = process.env.SPOTIFY_REFRESH_TOKEN;

const basic = Buffer.from(`${client_id}:${client_secret}`).toString("base64");
const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT = "https://api.spotify.com/v1/me/player/currently-playing";

async function getAccessToken() {
    const response = await fetch(TOKEN_ENDPOINT, {
        method: "POST",
        headers: {
            Authorization: `Basic ${basic}`,
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
            grant_type: "refresh_token",
            refresh_token: refresh_token!,
        }),
    });

    return response.json();
}

export async function GET() {
    // Return mock data if credentials not configured
    if (!client_id || !client_secret || !refresh_token) {
        return NextResponse.json({
            isPlaying: false,
            title: "",
            artist: "",
            album: "",
            albumImageUrl: "",
            songUrl: "",
        });
    }

    try {
        const { access_token } = await getAccessToken();

        const response = await fetch(NOW_PLAYING_ENDPOINT, {
            headers: {
                Authorization: `Bearer ${access_token}`,
            },
        });

        if (response.status === 204 || response.status > 400) {
            return NextResponse.json({
                isPlaying: false,
                title: "",
                artist: "",
                album: "",
                albumImageUrl: "",
                songUrl: "",
            });
        }

        const data = await response.json();

        if (!data.item) {
            return NextResponse.json({
                isPlaying: false,
                title: "",
                artist: "",
                album: "",
                albumImageUrl: "",
                songUrl: "",
            });
        }

        return NextResponse.json({
            isPlaying: data.is_playing,
            title: data.item.name,
            artist: data.item.artists.map((artist: { name: string }) => artist.name).join(", "),
            album: data.item.album.name,
            albumImageUrl: data.item.album.images[0]?.url || "",
            songUrl: data.item.external_urls.spotify,
        });
    } catch (error) {
        console.error("Spotify API error:", error);
        return NextResponse.json({
            isPlaying: false,
            title: "",
            artist: "",
            album: "",
            albumImageUrl: "",
            songUrl: "",
        });
    }
}
