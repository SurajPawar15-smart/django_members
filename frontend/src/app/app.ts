import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ApiService } from './api-service';
import { Router } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgFor],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('frontend');
  selected_member = { id: 0, name: '', surname: '', phone: 0, email: '', address: '', photo: '' };

  members = [
    {
      id: 1,
      name: 'Suraj',
      surname: 'Pawar',
      phone: '9876543210',
      email: 'suraj.pawar@example.com',
      address: 'Pune, Maharashtra, India',
      photo: 'https://picsum.photos/100/100?random=1',
    },
    {
      id: 2,
      name: 'Anjali',
      surname: 'Sharma',
      phone: '9123456780',
      email: 'anjali.sharma@example.com',
      address: 'Mumbai, Maharashtra, India',
      photo: 'https://picsum.photos/100/100?random=2',
    },
    {
      id: 3,
      name: 'Rahul',
      surname: 'Verma',
      phone: '9988776655',
      email: 'rahul.verma@example.com',
      address: 'Delhi, India',
      photo: 'https://picsum.photos/100/100?random=3',
    },
    {
      id: 4,
      name: 'Priya',
      surname: 'Singh',
      phone: '9871122334',
      email: 'priya.singh@example.com',
      address: 'Bangalore, Karnataka, India',
      photo: 'https://picsum.photos/100/100?random=4',
    },
    {
      id: 5,
      name: 'Amit',
      surname: 'Kumar',
      phone: '9112233445',
      email: 'amit.kumar@example.com',
      address: 'Hyderabad, Telangana, India',
      photo: 'https://picsum.photos/100/100?random=5',
    },
  ];

  constructor(private api: ApiService, private router: Router) {
    this.getMembers();
  }

  getMembers = () => {
    this.api.getAllMembers().subscribe(
      (data) => {
        this.members = data;
      },
      (error) => {
        console.log('Aconteceu um erro', error.message);
      }
    );
  };

  memberClicked = (member: any) => {
    this.router.navigate(['member-detail', member.id]);
  };
}
