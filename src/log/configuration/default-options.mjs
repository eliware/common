import winston from "winston";

const createDefaultTransports = () => [new winston.transports.Console()];

export default createDefaultTransports;
