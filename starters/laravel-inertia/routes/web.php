<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/login', fn () => Inertia::render('auth/login'))->name('login');

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('dashboard', [
            // Pass real Eloquent queries here matching MemberRecord / KpiCardItem shapes
            'members' => [],
        ]);
    })->name('dashboard');
});
