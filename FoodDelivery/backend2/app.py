from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'postgresql://user:password@db2:5432/fooddelivery')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

class Payment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.String(50))
    amount = db.Column(db.Float)
    status = db.Column(db.String(20), default='pending')

class Delivery(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.String(50))
    address = db.Column(db.String(200))
    status = db.Column(db.String(20), default='assigned')

with app.app_context():
    db.create_all()

@app.route('/payments/process', methods=['POST'])
def process_payment():
    data = request.json
    payment = Payment(order_id=data['orderId'], amount=data['amount'], status='completed')
    db.session.add(payment)
    db.session.commit()
    return jsonify({'paymentId': payment.id, 'status': 'completed'})

@app.route('/deliveries/assign', methods=['POST'])
def assign_delivery():
    data = request.json
    delivery = Delivery(order_id=data['orderId'], address=data['address'], status='assigned')
    db.session.add(delivery)
    db.session.commit()
    return jsonify({'deliveryId': delivery.id, 'status': 'assigned'})

@app.route('/deliveries/<int:delivery_id>/status', methods=['GET'])
def get_delivery_status(delivery_id):
    delivery = Delivery.query.get(delivery_id)
    if delivery:
        return jsonify({'status': delivery.status})
    return jsonify({'error': 'Delivery not found'}), 404

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)