import { Request, Response, NextFunction } from 'express';
import { validateCreateTask, validateUpdateTask } from '../../middlewares/validateMiddleware';

describe('validateMiddleware', () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let mockNext: NextFunction;
    let jsonMock: jest.Mock;
    let statusMock: jest.Mock;

    beforeEach(() => {
        jsonMock = jest.fn();
        statusMock = jest.fn().mockReturnValue({ json: jsonMock });
        mockRequest = { body: {} };
        mockResponse = { status: statusMock, json: jsonMock };
        mockNext = jest.fn();
    });

    describe('validateCreateTask', () => {
        it('should call next() when title is valid', () => {
            mockRequest.body = { title: 'Valid Task Title' };

            validateCreateTask(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(mockNext).toHaveBeenCalled();
            expect(statusMock).not.toHaveBeenCalled();
        });

        it('should return 400 when title is missing', () => {
            mockRequest.body = {};

            validateCreateTask(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(statusMock).toHaveBeenCalledWith(400);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                error: { message: 'Title is required.' },
            });
            expect(mockNext).not.toHaveBeenCalled();
        });

        it('should return 400 when title is empty string', () => {
            mockRequest.body = { title: '' };

            validateCreateTask(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(statusMock).toHaveBeenCalledWith(400);
            expect(mockNext).not.toHaveBeenCalled();
        });

        it('should return 400 when title is only whitespace', () => {
            mockRequest.body = { title: '   ' };

            validateCreateTask(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(statusMock).toHaveBeenCalledWith(400);
            expect(mockNext).not.toHaveBeenCalled();
        });

        it('should return 400 when status is invalid', () => {
            mockRequest.body = { title: 'Valid Title', status: 'INVALID' };

            validateCreateTask(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(statusMock).toHaveBeenCalledWith(400);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                error: { message: 'Invalid status. Must be PENDING, IN_PROGRESS, or COMPLETED.' },
            });
        });

        it('should return 400 when visibility is invalid', () => {
            mockRequest.body = { title: 'Valid Title', visibility: 'INVALID' };

            validateCreateTask(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(statusMock).toHaveBeenCalledWith(400);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                error: { message: 'Invalid visibility. Must be PRIVATE or PUBLIC.' },
            });
        });

        it('should accept valid status and visibility', () => {
            mockRequest.body = {
                title: 'Valid Title',
                status: 'IN_PROGRESS',
                visibility: 'PUBLIC',
            };

            validateCreateTask(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(mockNext).toHaveBeenCalled();
            expect(statusMock).not.toHaveBeenCalled();
        });
    });

    describe('validateUpdateTask', () => {
        it('should call next() when no status or visibility provided', () => {
            mockRequest.body = { title: 'Updated Title' };

            validateUpdateTask(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(mockNext).toHaveBeenCalled();
        });

        it('should return 400 when status is invalid', () => {
            mockRequest.body = { status: 'INVALID' };

            validateUpdateTask(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(statusMock).toHaveBeenCalledWith(400);
        });

        it('should return 400 when visibility is invalid', () => {
            mockRequest.body = { visibility: 'INVALID' };

            validateUpdateTask(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(statusMock).toHaveBeenCalledWith(400);
        });

        it('should accept valid status', () => {
            mockRequest.body = { status: 'COMPLETED' };

            validateUpdateTask(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(mockNext).toHaveBeenCalled();
        });
    });
});
