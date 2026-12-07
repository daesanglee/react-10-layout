
import { useState } from "react";
import styled from "styled-components";
import { Main } from "../styles/styles.tsx";
import { FaSearch, FaFilm } from "react-icons/fa";

const API_KEY = "6a0a8eb4";

type Movie = {
    Title: string;
    Year: string;
    imdbID: string;
    Poster: string;
};

type MovieDetail = Movie & {
    Genre: string;
    Plot: string;
    Director: string;
    Actors: string;
    Runtime: string;
    imdbRating: string;
};

type SearchResponse = {
    Search?: Movie[];
    Response: string;
    Error?: string;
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

const MovieList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

const MovieCard = styled.button<{ $active: boolean }>`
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

const Poster = styled.img`
    width: 65px;
    height: 90px;
    border-radius: 7px;
    object-fit: cover;
    background-color: #dddddd;
`;

const MovieInfo = styled.div`
    min-width: 0;
    flex: 1;
`;

const MovieName = styled.h3`
    margin-bottom: 7px;
    font-size: 15px;
`;

const MovieYear = styled.p`
    font-size: 13px;
    opacity: 0.6;
`;

const Detail = styled.div`
    display: flex;
    flex-direction: column;
    gap: 15px;
`;

const DetailPoster = styled.img`
    width: 180px;
    max-width: 100%;
    border-radius: 10px;
    object-fit: cover;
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

function MoviePage() {
    const [searchKeyword, setSearchKeyword] = useState("");
    const [movies, setMovies] = useState<Movie[]>([]);
    const [selectedMovie, setSelectedMovie] = useState<MovieDetail | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const searchMovies = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!searchKeyword.trim()) {
            setError("영화 제목을 입력해 주세요.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setSelectedMovie(null);

            const response = await fetch(
                `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchKeyword)}`,
            );

            const data: SearchResponse = await response.json();

            if (data.Response === "False") {
                setMovies([]);
                setError(data.Error || "검색 결과가 없습니다.");
                return;
            }

            setMovies(data.Search || []);
        } catch {
            setMovies([]);
            setError("영화 검색 중 오류가 발생했습니다.");
        } finally {
            setLoading(false);
        }
    };

    const getMovieDetail = async (movie: Movie) => {
        try {
            setLoading(true);
            setError("");
            setSelectedMovie(null);

            const response = await fetch(
                `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}&plot=full`,
            );

            const data: MovieDetail & { Response?: string; Error?: string } =
                await response.json();

            if (data.Response === "False") {
                setError(data.Error || "상세 정보를 가져오지 못했습니다.");
                return;
            }

            setSelectedMovie(data);
        } catch {
            setError("상세 정보를 가져오는 중 오류가 발생했습니다.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Page>
            <Title>Movie Search</Title>
            <Description>검색하고 싶은 영화 제목을 입력해 보세요.</Description>

            <SearchForm onSubmit={searchMovies}>
                <SearchInput
                    type="text"
                    value={searchKeyword}
                    onChange={e => setSearchKeyword(e.target.value)}
                    placeholder="영화 제목을 입력하세요."
                />

                <SearchButton type="submit" disabled={loading}>
                    <FaSearch />
                    검색
                </SearchButton>
            </SearchForm>

            <Content>
                <Panel>
                    <PanelTitle>
                        <FaFilm />
                        검색 결과 ({movies.length})
                    </PanelTitle>

                    {loading && movies.length === 0 ? (
                        <Message>검색 중입니다...</Message>
                    ) : error && movies.length === 0 ? (
                        <Message>{error}</Message>
                    ) : movies.length === 0 ? (
                        <Message>영화 제목을 검색해 주세요.</Message>
                    ) : (
                        <MovieList>
                            {movies.map(movie => (
                                <MovieCard
                                    key={movie.imdbID}
                                    type="button"
                                    $active={selectedMovie?.imdbID === movie.imdbID}
                                    onClick={() => getMovieDetail(movie)}
                                >
                                    {movie.Poster !== "N/A" && (
                                        <Poster src={movie.Poster} alt={movie.Title} />
                                    )}

                                    <MovieInfo>
                                        <MovieName>{movie.Title}</MovieName>
                                        <MovieYear>{movie.Year}</MovieYear>
                                    </MovieInfo>
                                </MovieCard>
                            ))}
                        </MovieList>
                    )}
                </Panel>

                <Panel>
                    <PanelTitle>영화 상세 정보</PanelTitle>

                    {loading && movies.length > 0 ? (
                        <Message>상세 정보를 불러오는 중...</Message>
                    ) : selectedMovie ? (
                        <Detail>
                            {selectedMovie.Poster !== "N/A" && (
                                <DetailPoster
                                    src={selectedMovie.Poster}
                                    alt={selectedMovie.Title}
                                />
                            )}

                            <DetailName>{selectedMovie.Title}</DetailName>
                            <DetailText>개봉 연도: {selectedMovie.Year}</DetailText>
                            <DetailText>장르: {selectedMovie.Genre}</DetailText>
                            <DetailText>감독: {selectedMovie.Director}</DetailText>
                            <DetailText>출연: {selectedMovie.Actors}</DetailText>
                            <DetailText>상영 시간: {selectedMovie.Runtime}</DetailText>
                            <DetailText>평점: {selectedMovie.imdbRating}</DetailText>
                            <DetailText>{selectedMovie.Plot}</DetailText>
                        </Detail>
                    ) : (
                        <Message>
                            {error || "왼쪽에서 영화를 선택해 주세요."}
                        </Message>
                    )}
                </Panel>
            </Content>
        </Page>
    );
}

export default MoviePage;
