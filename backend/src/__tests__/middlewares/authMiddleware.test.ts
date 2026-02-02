import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { authMiddleware, optionalAuthMiddleware } from '../../middlewares/authMiddleware';

// Mock jwt
jest.mock('jsonwebtoken');
const mockedJwt = jwt as jest.Mocked<typeof jwt>;

describe('authMiddleware', () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let mockNext: NextFunction;
    let jsonMock: jest.Mock;
    let statusMock: jest.Mock;

    beforeEach(() => {
        jsonMock = jest.fn();
        statusMock = jest.fn().mockReturnValue({ json: jsonMock });
        mockRequest = { headers: {} };
        mockResponse = { status: statusMock, json: jsonMock };
        mockNext = jest.fn();
        process.env.JWT_SECRET = 'test-secret';
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('authMiddleware', () => {
        it('should return 401 when no authorization header', () => {
            authMiddleware(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(statusMock).toHaveBeenCalledWith(401);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                error: { message: 'Access token is required.' },
            });
            expect(mockNext).not.toHaveBeenCalled();
        });

        it('should return 401 when authorization header does not start with Bearer', () => {
            mockRequest.headers = { authorization: 'Basic token123' };

            authMiddleware(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(statusMock).toHaveBeenCalledWith(401);
            expect(mockNext).not.toHaveBeenCalled();
        });

        it('should return 401 when token is invalid', () => {
            mockRequest.headers = { authorization: 'Bearer invalid-token' };
            mockedJwt.verify.mockImplementation(() => {
                throw new Error('Invalid token');
            });

            authMiddleware(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(statusMock).toHaveBeenCalledWith(401);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                error: { message: 'Invalid or expired token.' },
            });
        });

        it('should call next and attach user when token is valid', () => {
            const decodedToken = { userId: 'user-id-123' };
            mockRequest.headers = { authorization: 'Bearer valid-token' };
            mockedJwt.verify.mockReturnValue(decodedToken as never);

            authMiddleware(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(mockNext).toHaveBeenCalled();
            expect((mockRequest as any).user).toEqual({ id: 'user-id-123' });
        });
    });

    describe('optionalAuthMiddleware', () => {
        it('should call next without user when no authorization header', () => {
            optionalAuthMiddleware(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(mockNext).toHaveBeenCalled();
            expect((mockRequest as any).user).toBeUndefined();
        });

        it('should call next without user when token is invalid', () => {
            mockRequest.headers = { authorization: 'Bearer invalid-token' };
            mockedJwt.verify.mockImplementation(() => {
                throw new Error('Invalid token');
            });

            optionalAuthMiddleware(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(mockNext).toHaveBeenCalled();
            expect((mockRequest as any).user).toBeUndefined();
        });

        it('should attach user when token is valid', () => {
            const decodedToken = { userId: 'user-id-123' };
            mockRequest.headers = { authorization: 'Bearer valid-token' };
            mockedJwt.verify.mockReturnValue(decodedToken as never);

            optionalAuthMiddleware(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(mockNext).toHaveBeenCalled();
            expect((mockRequest as any).user).toEqual({ id: 'user-id-123' });
        });
    });
});
