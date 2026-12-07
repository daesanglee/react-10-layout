
import { useState } from "react";
import styled from "styled-components";
import { Main } from "../styles/styles.tsx";
import { FaRocket, FaSearch, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

type Rocket = {
    id: number;
    name: string;
    agency: string;
    date: string;
    location: string;
    status: "예정" | "성공" | "취소";
    description: string;
};

const rocketData: Rocket[] = [
    {
        id: 1,
        name: "Falcon 9",
        agency: "SpaceX",
        date: "2026-12-15",
        location: "Kennedy Space Center, USA",
        status: "예정",
        description: "위성을 지구 저궤도로 운반하는 재사용 가능한 로켓입니다.",
    },
    {
        id: 2,
        name: "Starship",
        agency: "SpaceX",
        date: "2026-12-20",
        location: "Starbase, Texas, USA",
        status: "예정",
        description: "인류의 달과 화성 탐사를 목표로 개발 중인 대형 우주선입니다.",
    },
    {
        id: 3,
        name: "Ariane 6",
        agency: "Arianespace",
        date: "2026-11-25",
        location: "Guiana Space Centre, French Guiana",
        status: "성공",
        description: "유럽의 차세대 우주 발사체입니다.",
    },
    {
        id: 4,
        name: "New Glenn",
        agency: "Blue Origin",
        date: "2026-12-28",
        location: "Cape Canaveral, USA",
        status: "예정",
        description: "Blue Origin에서 개발한 대형 재사용 발사체입니다.",
    },
    {
        id: 5,
        name: "Electron",
        agency: "Rocket Lab",
        date: "2026-11-10",
        location: "Mahia Peninsula, New Zealand",
        status: "취소",
        description: "소형 위성 발사를 위한 경량 발사체입니다.",
    },
];

const Page = styled(Main)`
    padding: 30px 38px;
`;

const Heading = styled.div`
    margin-bottom: 25px;
`;

const Title = styled.h1`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 10px;
    font-size: 28px;

    svg {
        color: #1976d2;
    }
`;

const Description = styled.p`
    opacity: 0.6;
`;

const Summary = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
    margin-bottom: 25px;

    @media (max-width: 650px) {
        grid-template-columns: 1fr;
    }
`;

const SummaryCard = styled.div`
    padding: 22px;
    border-radius: 12px;
    background-color: ${props => props.theme.color.muted};
`;

const SummaryLabel = styled.p`
    margin-bottom: 10px;
    font-size: 14px;
    opacity: 0.6;
`;

const SummaryNumber = styled.h2`
    font-size: 27px;
`;

const SearchArea = styled.div`
    display: flex;
    gap: 12px;
    margin-bottom: 22px;

    @media (max-width: 600px) {
        flex-direction: column;
    }
`;

const SearchBox = styled.div`
    display: flex;
    align-items: center;
    flex: 1;
    gap: 10px;
    padding: 0 15px;
    border-radius: 9px;
    background-color: ${props => props.theme.color.muted};

    svg {
        opacity: 0.5;
    }
`;

const SearchInput = styled.input`
    width: 100%;
    padding: 14px 0;
    border: none;
    outline: none;
    background: transparent;
    color: ${props => props.theme.color.text};
`;

const Filter = styled.select`
    padding: 0 15px;
    border: none;
    border-radius: 9px;
    outline: none;
    background-color: ${props => props.theme.color.muted};
    color: ${props => props.theme.color.text};
    cursor: pointer;
`;

const Content = styled.div`
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 22px;

    @media (max-width: 850px) {
        grid-template-columns: 1fr;
    }
`;

const Panel = styled.section`
    min-width: 0;
    padding: 22px;
    border-radius: 13px;
    background-color: ${props => props.theme.color.muted};
`;

const PanelTitle = styled.h2`
    margin-bottom: 18px;
    font-size: 19px;
`;

const RocketList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

const RocketItem = styled.button<{ $active: boolean }>`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    padding: 17px;
    border: none;
    border-radius: 10px;
    background-color: ${props =>
    props.$active ? "rgba(25, 118, 210, 0.15)" : "transparent"};
    color: ${props => props.theme.color.text};
    text-align: left;
    cursor: pointer;

    &:hover {
        background-color: rgba(25, 118, 210, 0.1);
    }
`;

const RocketInfo = styled.div`
    min-width: 0;
`;

const RocketName = styled.h3`
    margin-bottom: 6px;
    font-size: 16px;
`;

const RocketAgency = styled.p`
    font-size: 13px;
    opacity: 0.6;
`;

const Status = styled.span<{ $status: Rocket["status"] }>`
    flex-shrink: 0;
    padding: 6px 10px;
    border-radius: 20px;
    background-color: ${props => {
    if (props.$status === "성공") return "rgba(46, 204, 113, 0.15)";
    if (props.$status === "취소") return "rgba(231, 76, 60, 0.15)";
    return "rgba(25, 118, 210, 0.15)";
}};
    color: ${props => {
    if (props.$status === "성공") return "#2ecc71";
    if (props.$status === "취소") return "#e74c3c";
    return "#1976d2";
}};
    font-size: 12px;
    font-weight: 600;
`;

const Detail = styled.div`
    display: flex;
    flex-direction: column;
    gap: 18px;
`;

const RocketIcon = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 70px;
    height: 70px;
    border-radius: 18px;
    background-color: rgba(25, 118, 210, 0.12);
    color: #1976d2;
    font-size: 30px;
`;

const DetailName = styled.h2`
    font-size: 24px;
`;

const DetailText = styled.p`
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 14px;
    line-height: 1.6;

    svg {
        flex-shrink: 0;
        margin-top: 3px;
        color: #1976d2;
    }
`;

const Empty = styled.p`
    padding: 30px 10px;
    text-align: center;
    opacity: 0.6;
`;

function RocketPage() {
    const [keyword, setKeyword] = useState("");
    const [status, setStatus] = useState("전체");
    const [selectedRocket, setSelectedRocket] = useState<Rocket | null>(rocketData[0]);

    const filteredRockets = rocketData.filter(rocket => {
        const matchesKeyword =
            rocket.name.toLowerCase().includes(keyword.toLowerCase()) ||
            rocket.agency.toLowerCase().includes(keyword.toLowerCase());

        const matchesStatus = status === "전체" || rocket.status === status;

        return matchesKeyword && matchesStatus;
    });

    const scheduledCount = rocketData.filter(rocket => rocket.status === "예정").length;
    const successCount = rocketData.filter(rocket => rocket.status === "성공").length;
    const canceledCount = rocketData.filter(rocket => rocket.status === "취소").length;

    return (
        <Page>
            <Heading>
                <Title>
                    <FaRocket />
                    Rocket App
                </Title>
                <Description>우주 발사 일정과 로켓 정보를 확인해 보세요.</Description>
            </Heading>

            <Summary>
                <SummaryCard>
                    <SummaryLabel>발사 예정</SummaryLabel>
                    <SummaryNumber>{scheduledCount}</SummaryNumber>
                </SummaryCard>

                <SummaryCard>
                    <SummaryLabel>발사 성공</SummaryLabel>
                    <SummaryNumber>{successCount}</SummaryNumber>
                </SummaryCard>

                <SummaryCard>
                    <SummaryLabel>발사 취소</SummaryLabel>
                    <SummaryNumber>{canceledCount}</SummaryNumber>
                </SummaryCard>
            </Summary>

            <SearchArea>
                <SearchBox>
                    <FaSearch />
                    <SearchInput
                        value={keyword}
                        onChange={e => setKeyword(e.target.value)}
                        placeholder="로켓 이름 또는 발사 기관 검색"
                    />
                </SearchBox>

                <Filter value={status} onChange={e => setStatus(e.target.value)}>
                    <option value="전체">전체 상태</option>
                    <option value="예정">예정</option>
                    <option value="성공">성공</option>
                    <option value="취소">취소</option>
                </Filter>
            </SearchArea>

            <Content>
                <Panel>
                    <PanelTitle>발사 목록 ({filteredRockets.length})</PanelTitle>

                    {filteredRockets.length === 0 ? (
                        <Empty>검색 결과가 없습니다.</Empty>
                    ) : (
                        <RocketList>
                            {filteredRockets.map(rocket => (
                                <RocketItem
                                    key={rocket.id}
                                    type="button"
                                    $active={selectedRocket?.id === rocket.id}
                                    onClick={() => setSelectedRocket(rocket)}
                                >
                                    <RocketInfo>
                                        <RocketName>{rocket.name}</RocketName>
                                        <RocketAgency>{rocket.agency}</RocketAgency>
                                    </RocketInfo>

                                    <Status $status={rocket.status}>
                                        {rocket.status}
                                    </Status>
                                </RocketItem>
                            ))}
                        </RocketList>
                    )}
                </Panel>

                <Panel>
                    <PanelTitle>발사 상세 정보</PanelTitle>

                    {selectedRocket ? (
                        <Detail>
                            <RocketIcon>
                                <FaRocket />
                            </RocketIcon>

                            <DetailName>{selectedRocket.name}</DetailName>

                            <Status $status={selectedRocket.status}>
                                {selectedRocket.status}
                            </Status>

                            <DetailText>
                                <FaCalendarAlt />
                                발사 날짜: {selectedRocket.date}
                            </DetailText>

                            <DetailText>
                                <FaMapMarkerAlt />
                                발사 장소: {selectedRocket.location}
                            </DetailText>

                            <DetailText>
                                발사 기관: {selectedRocket.agency}
                            </DetailText>

                            <DetailText>{selectedRocket.description}</DetailText>
                        </Detail>
                    ) : (
                        <Empty>왼쪽에서 로켓을 선택해 주세요.</Empty>
                    )}
                </Panel>
            </Content>
        </Page>
    );
}

export default RocketPage;
