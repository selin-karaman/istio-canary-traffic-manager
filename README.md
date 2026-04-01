# ☸️ Istio Canary Traffic Manager
This project demonstrates a Canary Deployment strategy using Istio Service Mesh on a Kubernetes cluster. It allows for controlled, risk-mitigated software releases by splitting traffic between a stable version (v1 - Blue) and a new version (v2 - Green).

## 🎯 Project Objective
The main goal is to implement Traffic Management where 90% of the users stay on the stable environment while 10% are routed to the new features. This ensures that any potential bugs in the new version only affect a small fraction of users.

# 🏗️ Architecture & Tools
* **Orchestration: Kubernetes (Minikube)
* **Service Mesh:** Istio (Ingress Gateway, VirtualService, DestinationRule)
* **Runtime:** Node.js (Express.js)
* **Containerization:** Docker
* **Traffic Strategy:** Canary Release (90/10 Split)

## 📁 Project Structure

```
.
├── app/
│   ├── v1/ (Stable - Blue)
│   │   ├── app.js
│   │   └── Dockerfile
│   └── v2/ (Canary - Green)
│       ├── app.js
│       └── Dockerfile
├── istio/
│   ├── gateway.yaml
│   └── virtual-service.yaml
└── k8s/
    ├── deployment-v1.yaml
    ├── deployment-v2.yaml
    └── destination-rule.yaml
```

## 🚀 Getting Started
### 1. Prerequisites

- Minikube & Kubectl installed
- Istio installed on the cluster (istioctl install)
-Namespace labeled for Istio injection:
```
kubectl label namespace default istio-injection=enabled
```

### 2. Deploying the Applications

Apply the Kubernetes manifests for both versions:

```
kubectl apply -f k8s/deployment-v1.yaml
kubectl apply -f k8s/deployment-v2.yaml
```

### 3. Configuring Istio Traffic Management

Apply the Gateway and Routing rules:

```
kubectl apply -f istio/gateway.yaml
kubectl apply -f k8s/destination-rule.yaml
kubectl apply -f istio/virtual-service.yaml
```

### 4. Accessing the App

Run the Minikube tunnel in a separate terminal:
```
minikube tunnel
```

Now, open your browser and navigate to ```http://localhost```

## 📊 Traffic Shifting Logic
The VirtualService is configured with the following weights:

| Version | Role | Traffic Weight |
| :--- | :--- | :--- |
| **V1 (Blue)** | Stable | `90%` |
| **V2 (Green)** | Canary | `10%` |


## 🧠 Key Learning Outcomes
Through this project, I have gained hands-on experience and deep understanding in the following areas:
* **Service Mesh Architecture:** Mastered the decoupling of application logic from networking using ```Istio```. Learned how to manage microservices communication without modifying the application code.
* **Canary Deployment Strategy:** Implemented a risk-mitigation deployment pattern by shifting traffic incrementally between stable (v1) and canary (v2) versions.
* **Traffic Steering & Shifting:** Gained expertise in using Istio's VirtualService and Gateway resources to control Layer 7 (HTTP) traffic flow based on weights.
* **Service Discovery & Subsets:** Utilized DestinationRules to define version-specific subsets, enabling fine-grained routing within the Kubernetes cluster.
* **Observability & Sidecar Pattern:** Understood the Envoy Proxy sidecar injection mechanism and how it intercepts traffic to provide advanced networking features.
* **Infrastructure Troubleshooting:** Developed skills in debugging complex cloud-native environments using ```kubectl logs```, ```port-forwarding```, and ```minikube tunnel``` to bridge local and cluster networks.
