
import { useState, type FormEvent } from "react";
import styled from "styled-components";
import { Main } from "../styles/styles.tsx";
import { FaPen, FaTrash, FaSearch, FaClipboardList } from "react-icons/fa";

type Post = {
    id: number;
    title: string;
    content: string;
    category: string;
    date: string;
};

const Page = styled(Main)`
    padding: 30px 38px;
`;

const Title = styled.h1`
    margin-bottom: 10px;
    font-size: 28px;
`;

const Description = styled.p`
    margin-bottom: 25px;
    opacity: 0.6;
`;

const WritePanel = styled.section`
    margin-bottom: 25px;
    padding: 22px;
    border-radius: 14px;
    background-color: ${props => props.theme.color.muted};
`;

const PanelTitle = styled.h2`
    display: flex;
    align-items: center;
    gap: 9px;
    margin-bottom: 18px;
    font-size: 19px;
`;

const WriteForm = styled.form`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

const FormRow = styled.div`
    display: flex;
    gap: 10px;

    @media (max-width: 600px) {
        flex-direction: column;
    }
`;

const Input = styled.input`
    width: 100%;
    min-width: 0;
    padding: 13px 15px;
    border: none;
    border-radius: 8px;
    outline: none;
    background-color: ${props => props.theme.color.background};
    color: ${props => props.theme.color.text};
    font-size: 14px;
`;

const Select = styled.select`
    padding: 13px 15px;
    border: none;
    border-radius: 8px;
    outline: none;
    background-color: ${props => props.theme.color.background};
    color: ${props => props.theme.color.text};
`;

const TextArea = styled.textarea`
    width: 100%;
    min-height: 110px;
    padding: 13px 15px;
    border: none;
    border-radius: 8px;
    outline: none;
    resize: vertical;
    background-color: ${props => props.theme.color.background};
    color: ${props => props.theme.color.text};
    font-family: inherit;
    font-size: 14px;
`;

const WriteButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    align-self: flex-end;
    padding: 11px 20px;
    border: none;
    border-radius: 8px;
    background-color: #1976d2;
    color: white;
    font-weight: 600;
    cursor: pointer;
`;

const Content = styled.div`
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 25px;

    @media (max-width: 850px) {
        grid-template-columns: 1fr;
    }
`;

const Panel = styled.section`
    min-width: 0;
    padding: 22px;
    border-radius: 14px;
    background-color: ${props => props.theme.color.muted};
`;

const SearchBox = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 18px;
    padding: 12px 15px;
    border-radius: 8px;
    background-color: ${props => props.theme.color.background};

    input {
        width: 100%;
        border: none;
        outline: none;
        background: transparent;
        color: ${props => props.theme.color.text};
        font-size: 14px;
    }
`;

const PostList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`;

const PostItem = styled.button<{ $active: boolean }>`
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
    padding: 15px;
    border: none;
    border-radius: 9px;
    background-color: ${props =>
    props.$active ? "rgba(25, 118, 210, 0.15)" : "transparent"};
    color: ${props => props.theme.color.text};
    text-align: left;
    cursor: pointer;

    &:hover {
        background-color: rgba(25, 118, 210, 0.12);
    }
`;

const PostTop = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`;

const Category = styled.span`
    color: #1976d2;
    font-size: 12px;
    font-weight: 700;
`;

const PostTitle = styled.h3`
    font-size: 15px;
    overflow-wrap: anywhere;
`;

const PostDate = styled.p`
    font-size: 12px;
    opacity: 0.5;
`;

const Detail = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
`;

const DetailTitle = styled.h3`
    font-size: 22px;
    overflow-wrap: anywhere;
`;

const DetailContent = styled.p`
    min-height: 150px;
    line-height: 1.8;
    font-size: 14px;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;

const DeleteButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    align-self: flex-end;
    padding: 9px 14px;
    border: none;
    border-radius: 8px;
    background-color: #e74c3c;
    color: white;
    cursor: pointer;
`;

const Message = styled.p`
    padding: 30px 10px;
    text-align: center;
    opacity: 0.6;
`;

function BoardPage() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("자유");
    const [keyword, setKeyword] = useState("");
    const [selectedPost, setSelectedPost] = useState<Post | null>(null);

    const addPost = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
            alert("제목과 내용을 입력해 주세요.");
            return;
        }

        const newPost: Post = {
            id: Date.now(),
            title: title.trim(),
            content: content.trim(),
            category: category,
            date: new Date().toLocaleDateString("ko-KR"),
        };

        setPosts(prev => [newPost, ...prev]);
        setSelectedPost(newPost);

        setTitle("");
        setContent("");
        setCategory("자유");
    };

    const deletePost = (id: number) => {
        const confirmDelete = window.confirm("이 게시글을 삭제할까요?");

        if (!confirmDelete) {
            return;
        }

        setPosts(prev => prev.filter(post => post.id !== id));

        if (selectedPost?.id === id) {
            setSelectedPost(null);
        }
    };

    const filteredPosts = posts.filter(post => {
        return (
            post.title.toLowerCase().includes(keyword.toLowerCase()) ||
            post.content.toLowerCase().includes(keyword.toLowerCase())
        );
    });

    return (
        <Page>
            <Title>Board</Title>
            <Description>자유롭게 이야기를 나눠 보세요.</Description>

            <WritePanel>
                <PanelTitle>
                    <FaPen />
                    새 게시글 작성
                </PanelTitle>

                <WriteForm onSubmit={addPost}>
                    <FormRow>
                        <Select
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                        >
                            <option value="자유">자유</option>
                            <option value="질문">질문</option>
                            <option value="정보">정보</option>
                        </Select>

                        <Input
                            type="text"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            placeholder="제목을 입력하세요."
                        />
                    </FormRow>

                    <TextArea
                        value={content}
                        onChange={e => setContent(e.target.value)}
                        placeholder="내용을 입력하세요."
                    />

                    <WriteButton type="submit">
                        <FaPen />
                        게시글 등록
                    </WriteButton>
                </WriteForm>
            </WritePanel>

            <Content>
                <Panel>
                    <PanelTitle>
                        <FaClipboardList />
                        게시글 목록 ({posts.length})
                    </PanelTitle>

                    <SearchBox>
                        <FaSearch />
                        <input
                            type="text"
                            value={keyword}
                            onChange={e => setKeyword(e.target.value)}
                            placeholder="게시글 검색..."
                        />
                    </SearchBox>

                    {filteredPosts.length === 0 ? (
                        <Message>
                            {posts.length === 0
                                ? "아직 작성된 게시글이 없습니다."
                                : "검색 결과가 없습니다."}
                        </Message>
                    ) : (
                        <PostList>
                            {filteredPosts.map(post => (
                                <PostItem
                                    key={post.id}
                                    type="button"
                                    $active={selectedPost?.id === post.id}
                                    onClick={() => setSelectedPost(post)}
                                >
                                    <PostTop>
                                        <Category>{post.category}</Category>
                                        <PostDate>{post.date}</PostDate>
                                    </PostTop>

                                    <PostTitle>{post.title}</PostTitle>
                                </PostItem>
                            ))}
                        </PostList>
                    )}
                </Panel>

                <Panel>
                    <PanelTitle>게시글 상세 정보</PanelTitle>

                    {selectedPost ? (
                        <Detail>
                            <Category>{selectedPost.category}</Category>

                            <DetailTitle>{selectedPost.title}</DetailTitle>

                            <PostDate>작성일: {selectedPost.date}</PostDate>

                            <DetailContent>{selectedPost.content}</DetailContent>

                            <DeleteButton
                                type="button"
                                onClick={() => deletePost(selectedPost.id)}
                            >
                                <FaTrash />
                                게시글 삭제
                            </DeleteButton>
                        </Detail>
                    ) : (
                        <Message>왼쪽에서 게시글을 선택해 주세요.</Message>
                    )}
                </Panel>
            </Content>
        </Page>
    );
}

export default BoardPage;
