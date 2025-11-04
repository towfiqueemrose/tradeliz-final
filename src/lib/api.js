export const API_URL = process.env.NEXT_PUBLIC_API_URL;

// ====================== Companies ======================
export async function fetchCompanies() {
  const res = await fetch(`${API_URL}/api/companies`, {
    cache: "no-store", 
  });

  if (!res.ok) {
    throw new Error("Failed to fetch companies");
  }

  return res.json();
}



export async function fetchCompany(id) {
  const res = await fetch(`${API_URL}/api/companies/${id}`, {
    cache: "no-store", 
  });

  if (!res.ok) throw new Error("Company not found");

  return res.json();
}


export async function createCompany(formData) {
  const res = await fetch(`${API_URL}/api/companies`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to create company");
  }

  return res.json();
}


export async function updateCompany(id, formData) {
  formData.append("_method", "PUT");

  const res = await fetch(`${API_URL}/api/companies/${id}`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to update company");
  }

  return res.json();
}

export async function deleteCompany(id) {
  const res = await fetch(`${API_URL}/api/companies/${id}`, { method: "DELETE" });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to delete company");
  }
  return res.json();
}

// ====================== Employees ======================
export async function fetchEmployees(search = "", page = 1) {
  try {
    const url = new URL(`${API_URL}/api/employees`);
    if (search) url.searchParams.append("search", search);
    if (page) url.searchParams.append("page", page);

    const res = await fetch(url.toString(), { cache: "no-store" });
    if (!res.ok) throw new Error(`Failed to fetch employees: ${res.status}`);

    const data = await res.json();

    if (Array.isArray(data)) return data;
    if (data.data && Array.isArray(data.data)) return data.data;
    
    console.warn("Unexpected API response structure:", data);
    return [];
  } catch (error) {
    console.error("❌ Error in fetchEmployees:", error);
    return [];
  }
}

export async function createEmployee(formData) {
  const res = await fetch(`${API_URL}/api/employees`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Failed to create employee");
  return res.json();
}

export async function updateEmployee(id, formData) {
  formData.append("_method", "PUT");
  const res = await fetch(`${API_URL}/api/employees/${id}`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errorData = await res.json();
    console.error("❌ Update employee error:", errorData);
    throw new Error(errorData.message || "Failed to update employee");
  }
  return res.json();
}

export async function deleteEmployee(id) {
  const res = await fetch(`${API_URL}/api/employees/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete employee");
  return res.json();
}

export async function fetchDirectors() {
  try {
    const res = await fetch(`${API_URL}/api/employees/directors`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Failed to fetch directors: ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error("❌ Error in fetchDirectors:", error);
    return [];
  }
}

export async function fetchChairmain() {
  try {
    const res = await fetch(`${API_URL}/api/employees/chairmain`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Failed to fetch chairmain: ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error("❌ Error in fetchChairmain:", error);
    return [];
  }
}

// ====================== Packages ======================
export async function fetchPackages() {
  try {
    const res = await fetch(`${API_URL}/api/packages`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Failed to fetch packages: ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error("❌ Error in fetchPackages:", error);
    return [];
  }
}

export async function fetchPackageBySlug(slug) {
  try {
    const res = await fetch(`${API_URL}/api/packages/${slug}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Failed to fetch package: ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error("❌ Error in fetchPackageBySlug:", error);
    return null;
  }
}

export async function createPackage(formData) {
  const res = await fetch(`${API_URL}/api/packages`, { method: "POST", body: formData });
  const text = await res.text();
  console.log(text);  
}

export async function updatePackage(id, formData) {
  formData.append("_method", "PUT");
  
  const res = await fetch(`${API_URL}/api/packages/${id}`, { 
    method: "POST", 
    body: formData 
  });
  
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({ message: "Failed to update package" }));
    console.error("❌ Update package error:", errorData);
    throw new Error(errorData.message || "Failed to update package");
  }
  
  return res.json();
}

export async function deletePackage(id) {
  const res = await fetch(`${API_URL}/api/packages/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete package");
  return res.json();
}

// ====================== Contacts ======================
export async function fetchContacts(page = 1) {
  const res = await fetch(`${API_URL}/api/contacts?page=${page}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch contacts");
  return res.json(); 
}

export async function createContacts(formData) {
  const res = await fetch(`${API_URL}/api/contacts`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Failed to create contact");
  return res.json();
}

export async function deleteContact(id) {
  const res = await fetch(`${API_URL}/api/contacts/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete contact");
  return res.json();
}


// ====================== Reviews ======================
export async function fetchLatestReviews() {
  const res = await fetch(`${API_URL}/api/reviews/latest`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch reviews");
  return res.json();
}

export async function createReview(formData) {
  const res = await fetch(`${API_URL}/api/reviews`, {
    method: "POST",
    body: formData,
    cache: "no-store",
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to create review");
  }
  return res.json();
}

export async function deleteReview(id) {
  const res = await fetch(`${API_URL}/api/reviews/${id}`, {
    method: "DELETE",
    cache: "no-store",
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to delete review");
  }
  return res.json();
}

// ================= Admin Auth =================
export async function fetchAdminStatus() {
  const res = await fetch(`${API_URL}/api/admin/status`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to check admin status");
  const data = await res.json();
  return data.exists;
}

export async function registerAdmin(data) {
  const res = await fetch(`${API_URL}/api/admin/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Registration failed");
  }
  return res.json();
}

export async function loginAdmin(data) {
  const res = await fetch(`${API_URL}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Login failed");
  }
  return res.json();
}

export async function createAdmin(data, token) {
  const res = await fetch(`${API_URL}/api/admin/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Admin creation failed");
  }
  return res.json();
}

export async function fetchAdmins(token) {
  const res = await fetch(`${API_URL}/api/admins`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to fetch admins");
  }
  const result = await res.json();
  return result.data;
}



export async function deleteAdmin(id, token) {
  const res = await fetch(`${API_URL}/api/admins/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to delete admin");
  }
  return res.json();
}

export async function logout(token) {
  try {
    await fetch(`${API_URL}/api/admin/logout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch (err) {
    console.error("Logout API failed:", err);
  } finally {
    localStorage.removeItem("admin_token");
    document.cookie = "admin_token=; path=/; max-age=0";
  }
}
