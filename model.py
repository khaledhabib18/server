import numpy as np
from sklearn.linear_model import LinearRegression

# Example dataset
HR = np.array([70, 75, 80, 85]).reshape(-1,1)
SpO2 = np.array([98, 97, 96, 95]).reshape(-1,1)
Temp = np.array([36.5, 36.6, 36.7, 36.8]).reshape(-1,1)

X = np.hstack((HR, SpO2, Temp))
glucose = np.array([95, 105, 115, 130])  # reference glucometer

model = LinearRegression()
model.fit(X, glucose)

# print the constants 
print(model.coef_, model.intercept_)

predicted = model.predict([[78, 95, 36.6]])
print(predicted)
