
import { useState, type FormEvent } from "react";
import styled from "styled-components";
import { Main } from "../styles/styles.tsx";
import { FaSearch, FaBook } from "react-icons/fa";

type Book = {
    id: string;
    volumeInfo: {
        title: string;
        authors?: string[];
        description?: string;
        imageLinks?: {
            thumbnail?: string;
        };
        publishedDate?: string;
        pageCount?: number;
        categories?: string[];
        previewLink?: string;
    };
};

type BookResponse = {
    items?: Book[];
    totalItems: number;
    error?: {
        message?: string;
    };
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

const SearchForm = styled.form`
    display: flex;
    gap: 10px;
    margin-bottom: 25px;
`;

const SearchInput = styled.input`
    flex: 1;
    min-width: 0;
    padding: 14px 18px;
    border: none;
    border-radius: 10px;
    outline: none;
    background-color: ${props => props.theme.color.muted};
    color: ${props => props.theme.color.text};
    font-size: 15px;
`;

const SearchButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0 22px;
    border: none;
    border-radius: 10px;
    background-color: #1976d2;
    color: white;
    font-weight: 600;
    cursor: pointer;

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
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
    border: none;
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

const BookList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

const BookCard = styled.button<{ $active: boolean }>`
    display: flex;
    align-items: center;
    gap: 15px;
    width: 100%;
    padding: 12px;
    border: none;
    border-radius: 10px;
    background-color: ${props =>
            props.$active ? "rgba(25, 118, 210, 0.15)" : "transparent"};
    color: ${props => props.theme.color.text};
    text-align: left;
    cursor: pointer;

    &:hover {
        background-color: rgba(25, 118, 210, 0.12);
    }
`;

const BookPoster = styled.img`
    width: 65px;
    height: 90px;
    border-radius: 7px;
    object-fit: cover;
    background-color: #dddddd;
`;

const BookInfo = styled.div`
    min-width: 0;
    flex: 1;
`;

const BookName = styled.h3`
    margin-bottom: 7px;
    font-size: 15px;
`;

const BookAuthor = styled.p`
    font-size: 13px;
    opacity: 0.6;
`;

const Detail = styled.div`
    display: flex;
    flex-direction: column;
    gap: 15px;
`;

const DetailPoster = styled.img`
    width: 160px;
    max-width: 100%;
    max-height: 230px;
    border-radius: 10px;
    object-fit: contain;
    object-position: left;
`;

const DetailName = styled.h3`
    font-size: 22px;
`;

const DetailText = styled.p`
    font-size: 14px;
    line-height: 1.7;
    opacity: 0.8;
`;

const Message = styled.p`
    padding: 30px 10px;
    text-align: center;
    opacity: 0.6;
`;

const PreviewLink = styled.a`
    display: inline-block;
    width: fit-content;
    padding: 10px 16px;
    border-radius: 8px;
    background-color: #1976d2;
    color: white;
    font-size: 13px;
`;

function BooksPage() {
    const [keyword, setKeyword] = useState("");
    const [books, setBooks] = useState<Book[]>([]);
    const [selectedBook, setSelectedBook] = useState<Book | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const searchBooks = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const searchKeyword = keyword.trim();

        if (!searchKeyword) {
            setError("책 제목을 입력해 주세요.");
            return;
        }

        const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

        if (!API_KEY) {
            setError("Google API 키를 찾을 수 없습니다. .env 파일을 확인해 주세요.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setBooks([]);
            setSelectedBook(null);

            const params = new URLSearchParams({
                q: searchKeyword,
                maxResults: "20",
                printType: "books",
                key: API_KEY,
            });

            const response = await fetch(
                `https://www.googleapis.com/books/v1/volumes?${params.toString()}`,
            );

            const data: BookResponse = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error?.message || `API 오류가 발생했습니다. (${response.status})`,
                );
            }

            const searchResults = data.items || [];

            setBooks(searchResults);

            if (searchResults.length === 0) {
                setError("검색 결과가 없습니다. 다른 검색어를 입력해 주세요.");
            }
        } catch (err) {
            setBooks([]);

            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("책 검색 중 오류가 발생했습니다.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Page>
            <Title>Google Books</Title>
            <Description>찾고 싶은 책의 제목이나 작가를 검색해 보세요.</Description>

            <SearchForm onSubmit={searchBooks}>
                <SearchInput
                    type="text"
                    value={keyword}
                    onChange={e => setKeyword(e.target.value)}
                    placeholder="책 제목 또는 작가를 입력하세요."
                />

                <SearchButton type="submit" disabled={loading}>
                    <FaSearch />
                    {loading ? "검색 중..." : "검색"}
                </SearchButton>
            </SearchForm>

            <Content>
                <Panel>
                    <PanelTitle>
                        <FaBook />
                        검색 결과 ({books.length})
                    </PanelTitle>

                    {loading ? (
                        <Message>책을 검색하고 있습니다...</Message>
                    ) : error ? (
                        <Message>{error}</Message>
                    ) : books.length === 0 ? (
                        <Message>책 제목을 검색해 주세요.</Message>
                    ) : (
                        <BookList>
                            {books.map(book => (
                                <BookCard
                                    key={book.id}
                                    type="button"
                                    $active={selectedBook?.id === book.id}
                                    onClick={() => setSelectedBook(book)}
                                >
                                    {book.volumeInfo.imageLinks?.thumbnail && (
                                        <BookPoster
                                            src={book.volumeInfo.imageLinks.thumbnail}
                                            alt={book.volumeInfo.title}
                                        />
                                    )}

                                    <BookInfo>
                                        <BookName>{book.volumeInfo.title}</BookName>
                                        <BookAuthor>
                                            {book.volumeInfo.authors?.join(", ") ||
                                                "작가 정보 없음"}
                                        </BookAuthor>
                                    </BookInfo>
                                </BookCard>
                            ))}
                        </BookList>
                    )}
                </Panel>

                <Panel>
                    <PanelTitle>책 상세 정보</PanelTitle>

                    {selectedBook ? (
                        <Detail>
                            {selectedBook.volumeInfo.imageLinks?.thumbnail && (
                                <DetailPoster
                                    src={selectedBook.volumeInfo.imageLinks.thumbnail}
                                    alt={selectedBook.volumeInfo.title}
                                />
                            )}

                            <DetailName>{selectedBook.volumeInfo.title}</DetailName>

                            <DetailText>
                                작가:{" "}
                                {selectedBook.volumeInfo.authors?.join(", ") || "정보 없음"}
                            </DetailText>

                            <DetailText>
                                출판일: {selectedBook.volumeInfo.publishedDate || "정보 없음"}
                            </DetailText>

                            <DetailText>
                                페이지: {selectedBook.volumeInfo.pageCount || "정보 없음"}
                            </DetailText>

                            <DetailText>
                                장르:{" "}
                                {selectedBook.volumeInfo.categories?.join(", ") ||
                                    "정보 없음"}
                            </DetailText>

                            <DetailText>
                                {selectedBook.volumeInfo.description || "책 소개가 없습니다."}
                            </DetailText>

                            {selectedBook.volumeInfo.previewLink && (
                                <PreviewLink
                                    href={selectedBook.volumeInfo.previewLink}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    책 미리보기
                                </PreviewLink>
                            )}
                        </Detail>
                    ) : (
                        <Message>왼쪽에서 책을 선택해 주세요.</Message>
                    )}
                </Panel>
            </Content>
        </Page>
    );
}

export default BooksPage;
