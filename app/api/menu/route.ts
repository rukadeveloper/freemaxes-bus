import { NextResponse } from "next/server";

export interface MenuData {
    id: number;
    name: string;
    sub: Sub[]
}

export interface Sub {
    subId: number;
    name: string;
    link: string;
    thumbnail: string;
    korean: string;
    secondary: string;
}

export async function GET() {
    try {
        const menuData: MenuData[] = [
            {
                id: 1,
                name: "Introduction",
                sub: [
                    {
                        subId: 1,
                        name: "Company",
                        link: "/introduction/company",
                        thumbnail: "/thumbnail/thumbnail_01.jpg",
                        korean: "회사 소개",
                        secondary: "프리맥스에 대해 자세히 알아보세요."
                    },
                    {
                        subId: 2,
                        name: "Collaboration",
                        link: "/introduction/collaboration",
                        thumbnail: "/thumbnail/thumbnail_01.jpg",
                        korean: "협업",
                        secondary: "프리맥스와 함께하는 협업 기회에 대해 알아보세요."
                    },
                    {
                        subId: 3,
                        name: "Sub System",
                        link: "/introduction/subSystem",
                        thumbnail: "/thumbnail/thumbnail_01.jpg",
                        korean: "하위 시스템",
                        secondary: "프리맥스의 하위 시스템에 대해 알아보세요."
                    }
                ]
            },
            {
                id: 2,
                name: "Reservation",
                sub: [
                    {
                       subId: 1,
                       name: "Bus Reserv.",
                       link: "/reservation/bus",
                       thumbnail: "/thumbnail/thumbnail_01.jpg",
                       korean: "버스 예약",
                       secondary: "원하는 버스 시간대를 예약해 보세요."
                    },
                    {
                        subId: 2,
                        name: "Bus Stat Search",
                        link: "/reservation/busStatSearch",
                        thumbnail: "/thumbnail/thumbnail_01.jpg",
                        korean: "버스 상태 조회",
                        secondary: "버스의 현재 상태를 조회해 보세요."
                    }
                ]
            },
            {
                id: 3,
                name: "Promotion",
                sub: [
                    {
                        subId: 1,
                        name: "Past Event",
                        link: "/promotion/past-event",
                        thumbnail: "/thumbnail/thumbnail_01.jpg",
                        korean: "지난 이벤트",
                        secondary: "프리맥스의 지난 이벤트와 프로모션을 확인해 보세요."
                    },
                    {
                        subId: 2,
                        name: "Present Event",
                        link: "/promotion/present-event",
                        thumbnail: "/thumbnail/thumbnail_01.jpg",
                        korean: "다가오는 이벤트",
                        secondary: "프리맥스의 다가오는 이벤트와 프로모션을 확인해 보세요."
                    }
                ]
            },
            {
                id: 4,
                name: "Shops",
                sub: [
                    {
                        subId: 1,
                        name: "Coffee",
                        link: "/shops/coffee",
                        thumbnail: "/thumbnail/thumbnail_01.jpg",
                        korean: "커피",
                        secondary: "프리맥스의 커피 매장을 확인해 보세요."
                    },
                    {
                        subId: 2,
                        name: "Fashion",
                        link: "/shops/fashion",
                        thumbnail: "/thumbnail/thumbnail_01.jpg",
                        korean: "패션",
                        secondary: "프리맥스의 패션 매장을 확인해 보세요."
                    },
                    {
                        subId: 3,
                        name: "Trip Products",
                        link: "/shops/trip-products",
                        thumbnail: "/thumbnail/thumbnail_01.jpg",
                        korean: "여행 상품",
                        secondary: "프리맥스의 여행 상품 매장을 확인해 보세요."
                    }
                ]
            },
            {
                id: 5,
                name: "Community",
                sub: [
                    {
                        subId: 1,
                        name: "Free Board",
                        link: "/community/free-board",
                        thumbnail: "/thumbnail/thumbnail_01.jpg",
                        korean: "자유 게시판",
                        secondary: "프리맥스 커뮤니티의 자유 게시판에서 소통해 보세요."
                    },
                    {
                        subId: 2,
                        name: "Review",
                        link: "/community/review",
                        thumbnail: "/thumbnail/thumbnail_01.jpg",
                        korean: "리뷰",
                        secondary: "프리맥스 커뮤니티의 리뷰 게시판에서 의견을 나눠 보세요."
                    },
                    {
                        subId: 3,
                        name: "Notice",
                        link: "/community/notice",
                        thumbnail: "/thumbnail/thumbnail_01.jpg",
                        korean: "공지사항",
                        secondary: "프리맥스 커뮤니티의 공지사항을 확인해 보세요."
                    },
                    {
                        subId: 4,
                        name: "Q&A",
                        link: "/community/qna",
                        thumbnail: "/thumbnail/thumbnail_01.jpg",
                        korean: "질문과 답변",
                        secondary: "프리맥스 커뮤니티의 질문과 답변 게시판에서 궁금한 점을 해결해 보세요."
                    }
                ]
            }
        ];

        return NextResponse.json(menuData);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch menu data'}, 
            { status: 500});
    }
}