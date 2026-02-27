import api from "./api";

export const applyInternship = (internshipId) => {
  return api.post("/applications/apply", { internshipId });
};


export const getMyApplications = () => {
  return api.get("/applications/my");
};


export const getAllApplications = () => {
  return api.get("/applications");
};

export const updateApplicationStatus = (applicationId, status) => {
  return api.put("/applications/status", {
    applicationId,
    status
  });
};

export const createInternship = (data) => {
  return api.post("/internships", data);
};
export const getAllInternships = () => {
  return api.get("/internships");
};