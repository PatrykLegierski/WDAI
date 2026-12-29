import { useState } from 'react';

export interface User {
    id: number;
    username: string;
    fullName: string;
}

export interface KomentarzProps {
    id: number;
    body: string;
    postId: number;
    likes: number;
    user: User;
}

function Komentarz({ id, body, postId, likes, user }: KomentarzProps) {
    const [liczbaLikes, setLiczbaLikes] = useState<number>(likes);
    const [glos, setGlos] = useState<'like' | 'dislike' | null>(null);

    const inicjaly = user.fullName
        .split(' ')
        .map((czlon) => czlon[0] ?? '')
        .join('')
        .toUpperCase()
        .slice(0, 2);

    const dajLike = () => {
        if (glos === 'like') {
            setGlos(null);
            setLiczbaLikes((prev) => prev - 1);
        } else {
            setLiczbaLikes((prev) => prev + (glos === 'dislike' ? 2 : 1));
            setGlos('like');
        }
    };

    const dajDislike = () => {
        if (glos === 'dislike') {
            setGlos(null);
            setLiczbaLikes((prev) => prev + 1);
        } else {
            setLiczbaLikes((prev) => prev - (glos === 'like' ? 2 : 1));
            setGlos('dislike');
        }
    };

    return (
        <div
            style={{
                maxWidth: '560px',
                margin: '12px auto',
                padding: '16px',
                border: '1px solid #d1d5db',
                borderRadius: '12px',
                backgroundColor: '#ffffff',
                color: '#1f2937',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
                textAlign: 'left'
            }}
        >
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '10px'
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                        style={{
                            width: '38px',
                            height: '38px',
                            borderRadius: '50%',
                            backgroundColor: '#2563eb',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold',
                            fontSize: '14px'
                        }}
                    >
                        {inicjaly}
                    </div>
                    <div>
                        <div style={{ fontWeight: 'bold', fontSize: '15px' }}>
                            {user.fullName}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                            @{user.username} (ID użytkownika: {user.id})
                        </div>
                    </div>
                </div>

                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                    Post #{postId} · Komentarz #{id}
                </div>
            </div>

            <p style={{ margin: '10px 0 14px 0', lineHeight: 1.5, fontSize: '15px' }}>
                {body}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                    onClick={dajLike}
                    style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        border: '1px solid #d1d5db',
                        backgroundColor: '#f3f4f6',
                        color: '#111827',
                        cursor: 'pointer'
                    }}
                >
                    +
                </button>
                <span style={{ fontWeight: 'bold', minWidth: '24px', textAlign: 'center' }}>
                    {liczbaLikes}
                </span>
                <button
                    onClick={dajDislike}
                    style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        border: '1px solid #d1d5db',
                        backgroundColor: '#f3f4f6',
                        color: '#111827',
                        cursor: 'pointer'
                    }}
                >
                    -
                </button>
            </div>
        </div>
    );
}

export default Komentarz;