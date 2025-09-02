class ResponseError extends Error
{
    constructor(message="Something went wrong",statuscode=500)
    {
        super(message);
        this.statuscode=statuscode;
    }

}
export default ResponseError;