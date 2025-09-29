import "@testing-library/jest-dom";

Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
    }),
});

jest.mock("next/navigation", () => {
    const actual = jest.requireActual("next/navigation");
    return {
        ...actual,
        useRouter: () => ({ replace: jest.fn(), push: jest.fn() }),
        useParams: () => ({ id: "book-1" }),
    };
});

jest.mock("next-auth/react", () => ({
    __esModule: true,
    ...jest.requireActual("next-auth/react"),
    useSession: () => ({ data: null, status: "unauthenticated" }),
    signIn: jest.fn(),
    signOut: jest.fn(),
}));

jest.mock("@/lib/api-client", () => ({
    __esModule: true,
    default: {
        get: jest.fn(),
        post: jest.fn(),
        patch: jest.fn(),
        delete: jest.fn(),
        interceptors: { request: { use: jest.fn() } },
    },
}));
